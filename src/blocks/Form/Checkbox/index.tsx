import type { CheckboxField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl } from 'react-hook-form'

import { Controller, useFormContext } from 'react-hook-form'

import { Checkbox as CheckboxUi } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'

export const Checkbox: React.FC<
  CheckboxField & {
    errors: Partial<FieldErrorsImpl>
  }
> = ({ name, defaultValue, errors, label, required, width }) => {
  const { control } = useFormContext()

  return (
    <Width width={width}>
      <div className="flex items-center gap-2">
        {/* Controlled: the UI checkbox is a <button>, so register() would read its value as always set. */}
        <Controller
          control={control}
          defaultValue={defaultValue ?? false}
          name={name}
          render={({ field }) => (
            <CheckboxUi
              checked={field.value === true}
              id={name}
              onBlur={field.onBlur}
              onCheckedChange={(checked) => field.onChange(checked === true)}
              ref={field.ref}
            />
          )}
          rules={{ required: required ? 'Zaznacz to pole, aby wysłać formularz.' : false }}
        />
        <Label htmlFor={name}>
          {required && (
            <span className="required">
              * <span className="sr-only">(wymagane)</span>
            </span>
          )}
          {label}
        </Label>
      </div>
      {errors[name] && <Error name={name} />}
    </Width>
  )
}
