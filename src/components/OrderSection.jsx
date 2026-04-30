import { useState } from 'react';

// Форма отправляет заявку на серверный endpoint, который сохраняет ее и может переслать в Telegram.
export default function OrderSection({ content, contacts }) {
  const phoneHref = `tel:${contacts.phone.replace(/[^\d+]/g, '')}`;
  const phoneDigits = contacts.phone.replace(/\D/g, '');
  const telegramHref = `https://t.me/${contacts.telegram.replace('@', '')}`;
  const whatsappHref = `https://wa.me/${phoneDigits}`;
  const maxHref = `https://max.ru/${contacts.max.replace('@', '')}`;
  const instagramHref = `https://instagram.com/${contacts.instagram.replace('@', '')}`;
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      format: formData.get('format'),
      page: window.location.href,
    };

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || 'Не удалось отправить заявку');
      }

      form.reset();
      setStatus({
        type: 'success',
        message: result.telegramSent
          ? 'Заявка отправлена. Мы скоро свяжемся с вами.'
          : 'Заявка принята и сохранена. Подключите Telegram-настройки, чтобы получать ее сразу в чат.',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Не удалось отправить заявку. Напишите нам в Telegram.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="order-section" id={content.id}>
      <div className="container order-section__layout">
        <div className="order-section__content">
          <h2>{content.title}</h2>
          <p>{content.text}</p>

          <div className="order-section__contacts" aria-label="Контакты">
            <a href={phoneHref}>{contacts.phone}</a>
            <a href={telegramHref}>{contacts.telegram}</a>
            <a href={instagramHref}>Instagram: {contacts.instagram}</a>
          </div>

          <div className="order-section__messengers" aria-label="Быстрая связь">
            <a href={telegramHref}>Телеграм</a>
            <a href={whatsappHref}>Вацап</a>
            <a href={maxHref}>Макс</a>
          </div>
        </div>

        <form
          className="order-form"
          onSubmit={handleSubmit}
        >
          <label>
            <span>Имя</span>
            <input type="text" name="name" placeholder="Как к вам обращаться" autoComplete="name" required />
          </label>

          <label>
            <span>Телефон</span>
            <input type="tel" name="phone" placeholder="+7 999 123-45-67" autoComplete="tel" required />
          </label>

          <label>
            <span>Формат мероприятия</span>
            <select name="format" defaultValue="" required>
              <option value="" disabled>
                Выберите формат
              </option>
              {content.formats.map((format) => (
                <option value={format} key={format}>
                  {format}
                </option>
              ))}
            </select>
          </label>

          <button className="button button--yellow" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Отправляем...' : 'Оставить заявку'}
          </button>

          {status.message && (
            <p className={`order-form__status order-form__status--${status.type}`} role="status">
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
