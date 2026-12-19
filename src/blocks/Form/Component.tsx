'use client'
import type { FormFieldBlock, Form as FormType } from '@payloadcms/plugin-form-builder/types'

import { useRouter } from 'next/navigation'
import React, { useCallback, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import RichText from '@/components/RichText'
import { buttonStyles } from '@/components/ButtonLink'
import { HONEYPOT_FIELD_NAME } from '@/utilities/honeypot'

import { fields } from './fields'
import { getClientSideURL } from '@/utilities/getURL'

export type FormBlockType = {
  anchor?: string | null
  blockName?: string
  blockType?: 'formBlock'
  eyebrow?: string | null
  heading: string
  description?: string | null
  form: FormType
}

export const FormBlock: React.FC<
  {
    id?: string
  } & FormBlockType
> = (props) => {
  const {
    anchor,
    eyebrow,
    heading,
    description,
    form: formFromProps,
    form: { id: formID, confirmationMessage, confirmationType, redirect, submitButtonLabel } = {},
  } = props

  const formMethods = useForm({
    defaultValues: formFromProps.fields,
  })
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = formMethods

  const [isLoading, setIsLoading] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState<boolean>()
  const [error, setError] = useState<{ message: string; status?: string } | undefined>()
  const router = useRouter()

  const onSubmit = useCallback(
    (data: FormFieldBlock[]) => {
      let loadingTimerID: ReturnType<typeof setTimeout>
      const submitForm = async () => {
        setError(undefined)

        const { [HONEYPOT_FIELD_NAME]: honeypotValue, ...fieldData } = data as unknown as Record<
          string,
          unknown
        >

        // A real visitor never sees or fills this field; a bot that does gets
        // the same success screen, but the submission is dropped server-side.
        if (honeypotValue) {
          setIsLoading(false)
          setHasSubmitted(true)
          return
        }

        const dataToSend = [
          ...Object.entries(fieldData).map(([name, value]) => ({ field: name, value })),
          { field: HONEYPOT_FIELD_NAME, value: '' },
        ]

        // delay loading indicator by 1s
        loadingTimerID = setTimeout(() => {
          setIsLoading(true)
        }, 1000)

        try {
          const req = await fetch(`${getClientSideURL()}/api/form-submissions`, {
            body: JSON.stringify({
              form: formID,
              submissionData: dataToSend,
            }),
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
          })

          const res = await req.json()

          clearTimeout(loadingTimerID)

          if (req.status >= 400) {
            setIsLoading(false)

            setError({
              message: res.errors?.[0]?.message || 'Internal Server Error',
              status: res.status,
            })

            return
          }

          setIsLoading(false)
          setHasSubmitted(true)

          if (confirmationType === 'redirect' && redirect) {
            const { url } = redirect

            const redirectUrl = url

            if (redirectUrl) router.push(redirectUrl)
          }
        } catch (err) {
          console.warn(err)
          setIsLoading(false)
          setError({
            message: 'Something went wrong.',
          })
        }
      }

      void submitForm()
    },
    [router, formID, redirect, confirmationType],
  )

  return (
    <section className="section" id={anchor || undefined}>
      <div className="mx-auto flex max-w-[48rem] flex-col gap-6">
        <div>
          {eyebrow && (
            <p className="text-brand font-display text-base font-semibold tracking-[0.14em] uppercase">
              {eyebrow}
            </p>
          )}
          <h2 className="heading">{heading}</h2>
          {description && <p className="text-ink-soft mt-2 max-w-[30em]">{description}</p>}
        </div>

        <div className="border-border bg-background rounded-card border p-6 lg:p-8">
          <FormProvider {...formMethods}>
            {!isLoading && hasSubmitted && confirmationType === 'message' && (
              <RichText data={confirmationMessage} />
            )}
            {isLoading && !hasSubmitted && <p>Wysyłanie…</p>}
            {error && <div>{`${error.status || '500'}: ${error.message || ''}`}</div>}
            {!hasSubmitted && (
              <form id={formID} onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-4 last:mb-0">
                  {formFromProps &&
                    formFromProps.fields &&
                    formFromProps.fields?.map((field, index) => {
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      const Field: React.FC<any> = fields?.[field.blockType as keyof typeof fields]
                      if (Field) {
                        return (
                          <div className="mb-6 last:mb-0" key={index}>
                            <Field
                              form={formFromProps}
                              {...field}
                              {...formMethods}
                              control={control}
                              errors={errors}
                              register={register}
                            />
                          </div>
                        )
                      }
                      return null
                    })}
                </div>

                {/* Hidden from real visitors; a filled-in value marks the submission as spam. */}
                <input
                  aria-hidden="true"
                  autoComplete="off"
                  className="absolute size-px -translate-x-full opacity-0"
                  tabIndex={-1}
                  {...register(HONEYPOT_FIELD_NAME as never)}
                />

                <button className={buttonStyles()} form={formID} type="submit">
                  {submitButtonLabel}
                </button>
              </form>
            )}
          </FormProvider>
        </div>
      </div>
    </section>
  )
}
