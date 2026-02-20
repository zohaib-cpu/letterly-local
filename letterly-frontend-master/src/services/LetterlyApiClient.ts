import { Api as LetterlyApi } from 'services/LetterlyApi'

export class LetterlyApiClient extends LetterlyApi<unknown> {
  constructor(baseURL: string = '/api/') {
    super({
      baseURL
    })
  }
}
