/* eslint-disable @typescript-eslint/ban-types */
import { NonFunctionKeys } from 'utility-types'
import { WritableKeys } from 'ts-essentials'
import { EntityWithMeta } from '../entities'

export type PickNonFunctionFields<T extends object> = Pick<
  T,
  NonFunctionKeys<T>
>

export type PickWritableFields<T extends object> = Pick<
  T,
  WritableKeys<PickNonFunctionFields<T>>
>

export type PickFieldsWithoutGetterFields<T extends object> =
  PickWritableFields<PickNonFunctionFields<T>>

/**
 * Suppose to be used only with Model classes in their constructors
 */
export type DefaultConstructorFields<T extends object> = Omit<
  PickFieldsWithoutGetterFields<T>,
  keyof EntityWithMeta
>

/**
 * Suppose to be used only with Model classes in their constructors
 */
export type DefaultDtoConstructorFields<T extends object> =
  PickFieldsWithoutGetterFields<T>
