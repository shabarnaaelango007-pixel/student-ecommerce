import dotenv from 'dotenv'

dotenv.config()

const portValue = process.env.PORT
const port = portValue === undefined ? 5000 : Number(portValue)

if (
  !Number.isInteger(port) ||
  port < 1 ||
  port > 65535
) {
  throw new Error('PORT must be a valid integer between 1 and 65535.')
}

export const env = { port }
