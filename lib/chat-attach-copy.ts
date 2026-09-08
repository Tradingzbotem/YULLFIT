import type { LandingLang } from '@/lib/landing-locale';

export function getChatAttachCopy(lang: LandingLang) {
  if (lang === 'en') {
    return {
      add: 'Add a photo or Word file',
      remove: 'Remove file',
      image: 'Photo',
      document: 'Word document',
      errorType: 'You can send JPG, PNG, WebP photos or Word files (.doc, .docx).',
      errorSize: 'The file is too large — 5 MB maximum.',
      errorUpload: 'Could not upload the file. Please try again.',
      empty: 'Write a message or add a file.',
    };
  }
  if (lang === 'ru') {
    return {
      add: 'Добавить фото или файл Word',
      remove: 'Удалить файл',
      image: 'Фото',
      document: 'Документ Word',
      errorType: 'Можно отправить фото JPG, PNG, WebP или файл Word (.doc, .docx).',
      errorSize: 'Файл слишком большой — максимум 5 МБ.',
      errorUpload: 'Не удалось загрузить файл. Попробуйте ещё раз.',
      empty: 'Напишите сообщение или добавьте файл.',
    };
  }
  return {
    add: 'Dodaj zdjęcie albo plik Word',
    remove: 'Usuń plik',
    image: 'Zdjęcie',
    document: 'Dokument Word',
    errorType: 'Możesz wysłać zdjęcie JPG, PNG, WebP albo plik Word (.doc, .docx).',
    errorSize: 'Plik jest za duży — maksymalnie 5 MB.',
    errorUpload: 'Nie udało się wgrać pliku. Spróbuj ponownie.',
    empty: 'Napisz wiadomość albo dodaj plik.',
  };
}
