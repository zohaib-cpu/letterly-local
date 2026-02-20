import { api } from '@/services/api'

/**
 * Gets the English language ID from the supported languages
 * @returns Promise<number | null> - The English language ID, or null if not found
 */
export async function getEnglishLanguageId(): Promise<number | null> {
  try {
    const response = await api.getSupportedLanguages(
      {
        search: 'English',
        take: 100
      },
      {}
    )

    if (response?.data?.data) {
      // Try to find by languageName "English" first
      const englishByName = response.data.data.find(
        (lang) => lang.languageName?.toLowerCase() === 'english'
      )
      if (englishByName) {
        return englishByName.id
      }

      // Fallback: find by languageCode "en"
      const englishByCode = response.data.data.find(
        (lang) => lang.languageCode?.toLowerCase() === 'en' || lang.code?.toLowerCase() === 'en'
      )
      if (englishByCode) {
        return englishByCode.id
      }
    }

    return null
  } catch (error) {
    console.error('Error fetching English language ID:', error)
    return null
  }
}
