import type { NextApiRequest, NextApiResponse } from 'next'

type Data = {
  apiUrl: string
}

export default function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  res.status(200).json({ apiUrl: 'http://localhost:3001' })
}
