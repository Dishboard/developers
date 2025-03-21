import { validateOrReject } from 'class-validator'

interface ValidationError {
  children?: ValidationError[];
  constraints?: { [key: string]: string };
}

// looping through all children and get validation errors into an array
const getChildrenMessages = (error: ValidationError) => {
  if (!error?.children || !Array.isArray(error.children)) {
    return []
  }

  const messagesMatrix = error.children
    .filter((e) => e?.constraints && typeof e.constraints === 'object') 
    .map((error) => {
      if (error.constraints && typeof error.constraints === 'object') {
        return Object.values(error.constraints);
      }
      return [];
    });
  // concating all error messages into one array
  let messages : string [] = []
  for (let messageArray of messagesMatrix) {
    messages = messages.concat(messageArray)
  }

  return messages
}

// looping through all constraints and get validation errors into an array
const getConstrainMessages = (error: ValidationError) => {
  if (!error?.constraints || typeof error.constraints !== 'object') {
    return []
  }

  // concating all error messages into one array
  let messages : string [] = []
  for (let messageArray of Object.values(error.constraints)) {
    messages = messages.concat(messageArray)
  }

  return messages
}

export interface ValidatorOptions {
  skipMissingProperties?: boolean
  whitelist?: boolean
  forbidNonWhitelisted?: boolean
  groups?: string[]
  dismissDefaultMessages?: boolean
  validationError?: {
    target?: boolean
    value?: boolean
  }
  forbidUnknownValues?: boolean
}

export const validate = async <T extends object> (
  object: T,
  options: ValidatorOptions = {},
  groups = null,
  skipMissingProperties: boolean | null = null,
) => {
  try {
    await validateOrReject(object, options)
  } catch (errors) {
    console.log(errors)
    if (!Array.isArray(errors)) {
      throw errors
    }

    // if some properties don't validate, the class-validator library will throw an array of errors
    // i.e. ["email not string", "username too long", "id not integer"] etc...
    // we want to catch all these errors and wrap them under a single ValidationError defined by us
    const error = new Error()

    let messages: string [] = []
    for (let error of errors) {
      messages = messages.concat(getChildrenMessages(error))
      messages = messages.concat(getConstrainMessages(error))
    }

    // Internal validation error on object
    error.message = `${object.constructor.name}: ${messages.join(', ')}.`

    throw error
  }
}
