import { validate } from "./validate"

export abstract class BaseInput {

  [key: string]: unknown;

  constructor(fields: Record<string, unknown>) {
    for (const field in fields) {
      this[field] = fields[field]
    }

    return this
  }

  public async validate() {
    await validate(this, {}, null, true)
  }
} 
