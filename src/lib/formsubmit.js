const FORM_EMAIL = 'rader1410@gmail.com'
export const FORMSUBMIT_URL = `https://formsubmit.co/${FORM_EMAIL}`

export async function submitCallbackForm({ name, phone, message }) {
  const body = new FormData()
  body.append('_subject', 'Нова заявка на дзвінок — Svitart Deko')
  body.append('_template', 'table')
  body.append('_captcha', 'false')
  body.append('Ім\'я', name)
  body.append('Телефон', phone)
  body.append('Повідомлення', message || '(не вказано)')

  const res = await fetch(FORMSUBMIT_URL, {
    method: 'POST',
    body,
    headers: { Accept: 'application/json' },
  })
  return res.ok
}

export async function submitReviewForm({ name, role, rating, text, phone, email }) {
  const body = new FormData()
  body.append('_subject', 'Новий відгук — Svitart Deko')
  body.append('_template', 'table')
  body.append('_captcha', 'false')
  body.append('Ім\'я', name)
  body.append('Тип клієнта', role || '(не вказано)')
  body.append('Оцінка', `${rating} / 5`)
  body.append('Текст відгуку', text)
  body.append('Телефон', phone || '(не вказано)')
  body.append('Email', email || '(не вказано)')

  const res = await fetch(FORMSUBMIT_URL, {
    method: 'POST',
    body,
    headers: { Accept: 'application/json' },
  })
  return res.ok
}
