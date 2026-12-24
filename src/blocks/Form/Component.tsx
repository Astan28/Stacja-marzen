'use client'
import type { FormFieldBlock, Form as FormType } from '@payloadcms/plugin-form-builder/types'

import { useRouter } from 'next/navigation'
import React, { useCallback, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import RichText from '@/components/RichText'
import { buttonStyles } from '@/components/ButtonLink'
import { HONEYPOT_FIELD_NAME } from '@/utilities/honeypot'
import { telHref } from '@/utilities/telHref'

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

type Contact = { phone?: string | null; email?: string | null }

export const FormBlock: React.FC<
  {
    id?: string
    contact?: Contact
  } & FormBlockType
> = (props) => {
  const {
    anchor,
    contact,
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
  const [failed, setFailed] = useState(false)
  const router = useRouter()

  const onSubmit = useCallback(
    (data: FormFieldBlock[]) => {
      let loadingTimerID: ReturnType<typeof setTimeout>
      const submitForm = async () => {
        setFailed(false)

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

          clearTimeout(loadingTimerID)

          if (!req.ok) {
            console.warn('Form submission failed', req.status, await req.text())
            setIsLoading(false)
            setFailed(true)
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
          clearTimeout(loadingTimerID)
          setIsLoading(false)
          setFailed(true)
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
            {failed && <SubmitFailedNotice contact={contact} />}
            {!hasSubmitted && (
              // noValidate: the browser's own bubbles follow its UI language, often English.
              <form id={formID} noValidate onSubmit={handleSubmit(onSubmit)}>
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

const SubmitFailedNotice: React.FC<{ contact?: Contact }> = ({ contact }) => (
  <div
    className="border-action text-ink mb-6 rounded-[20px] border-2 bg-[#fdecee] px-5 py-4"
    role="alert"
  >
    <p className="font-extrabold">Nie udało się wysłać formularza.</p>
    <p className="mt-1">
      Przepraszamy, coś poszło nie tak. Spróbuj ponownie za chwilę albo skontaktuj się z nami
      bezpośrednio
      {contact?.phone || contact?.email ? ':' : '.'}
    </p>
    {(contact?.phone || contact?.email) && (
      <ul className="mt-2 flex flex-col gap-1 font-extrabold">
        {contact.phone && (
          <li>
            Telefon:{' '}
            <a className="text-brand underline" href={telHref(contact.phone)}>
              {contact.phone}
            </a>
          </li>
        )}
        {contact.email && (
          <li>
            E-mail:{' '}
            <a className="text-brand break-all underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </li>
        )}
      </ul>
    )}
  </div>
)
