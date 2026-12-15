import { ChangeEvent, FormEvent, MouseEvent, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
  ArrowRight,
  Check,
  Clock3,
  MessageCircle,
  Phone,
  Send,
  Smartphone,
  ShieldCheck,
  X,
} from 'lucide-react';

type ContactMethod = 'max' | 'telegram' | 'whatsapp' | 'call';

type ContactFormData = {
  name: string;
  phone: string;
  comment: string;
};

const heroImage = '/Задумчивыи_взгляд_у_окна_в_дождь_(1).png';
const spaceImage =
  'https://images.pexels.com/photos/10496905/pexels-photo-10496905.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200';
const closingImage =
  'https://images.pexels.com/photos/5790917/pexels-photo-5790917.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200';

const telegramUrl = 'https://t.me/prostranstvo_psihologii';
const maxUrl = 'https://max.ru/u/f9LHodD0cOIKokIuWjhsXc-0eFyenee1irAqLiCcWJU3FF1zKLVIGgjhuHE';

const painPoints = [
  'Постоянно прокручиваете в голове мысли об измене',
  'Не можете снова доверять партнёру',
  'Не знаете, простить измену или уйти',
  'Испытываете обиду, злость и душевную боль',
  'Сомневаетесь в себе и своей привлекательности',
  'Не представляете, как жить дальше',
];

const supportPoints = [
  'Справиться с душевной болью и тревогой',
  'Разобраться в своих чувствах и переживаниях',
  'Понять, почему так трудно отпустить произошедшего',
  'Справиться с обидой и навязчивыми мыслями',
  'Восстановить самооценку и уверенность в себе',
  'Понять, как жить дальше — вместе или отдельно',
];

const steps = [
  {
    title: 'Рассказываете о ситуации',
    text: 'Вы рассказываете о том, что произошло и что вас сейчас беспокоит.',
  },
  {
    title: 'Разбираетесь в причинах',
    text: 'Вместе с психологом разбираетесь в своих чувствах и переживаниях.',
  },
  {
    title: 'Определяете, что мешает',
    text: 'Определяете, что мешает справиться с болью и двигаться дальше.',
  },
  {
    title: 'Намечаете шаги',
    text: 'Намечаете дальнейшие шаги для эмоционального восстановления.',
  },
];

const bookingSteps = [
  {
    number: '01',
    title: 'Оставьте заявку',
    text: 'Нажмите на кнопку записи и выберите удобный способ связаться.',
  },
  {
    number: '02',
    title: 'Выберите время',
    text: 'Мы согласуем день и время онлайн-встречи, подходящие вашему ритму.',
  },
  {
    number: '03',
    title: 'Встречайтесь',
    text: 'Получите ссылку на консультацию и приходите в спокойное, безопасное пространство.',
  },
];

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="Пространство психологии">
      <span className="brand-mark">
        <img src="/Зеленыи_профиль_с_цветком_лотоса.png" alt="Логотип Пространство психологии" />
      </span>
      <span className="brand-copy">
        <strong>Пространство психологии</strong>
        <small>Психологическое сообщество</small>
      </span>
    </a>
  );
}

function BookingButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button className="button button-primary" type="button" onClick={onOpen}>
      Записаться на консультацию
      <ArrowRight size={16} strokeWidth={1.8} />
    </button>
  );
}

function MessengerButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className="messenger-buttons">
      <a className="messenger-button messenger-button--telegram" href={telegramUrl} target="_blank" rel="noopener noreferrer">
        <Send size={15} /> {compact ? 'Telegram' : 'Написать в Telegram'}
      </a>
      <a className="messenger-button messenger-button--max" href={maxUrl} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={15} /> {compact ? 'MAX' : 'Написать в MAX'}
      </a>
    </div>
  );
}

function ContactForm({ onClose, onSubmitted }: { onClose: () => void; onSubmitted: () => void }) {
  const [contactMethod, setContactMethod] = useState<ContactMethod>('max');
  const [formData, setFormData] = useState<ContactFormData>({ name: '', phone: '', comment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const request = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      contact_method: contactMethod,
      comment: formData.comment.trim() || null,
    };

    const { error } = await supabase.from('consultation_requests').insert(request);

    setIsSubmitting(false);
    if (error) {
      setSubmitError('Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.');
      return;
    }

    // уведомление отправляем до переадресации: на мобильных переход может оборвать запрос;
    // ждём максимум 4 секунды, чтобы не задерживать посетителя
    try {
      await Promise.race([
        fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-telegram-notification`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: request.name,
            phone: request.phone,
            contactMethod,
            comment: request.comment ?? '',
          }),
        }),
        new Promise<void>((resolve) => setTimeout(resolve, 4000)),
      ]);
    } catch {
      // сбой уведомления не мешает посетителю: заявка уже сохранена
    }

    onSubmitted();
  };

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setFormData((current) => ({ ...current, name: event.target.value }));
  };

  const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setFormData((current) => ({ ...current, phone: event.target.value }));
  };

  const handleCommentChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    setFormData((current) => ({ ...current, comment: event.target.value }));
  };

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={handleBackdropMouseDown}>
      <section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-form-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Закрыть форму">
          <X size={22} strokeWidth={1.7} />
        </button>
        <p className="eyebrow">Онлайн-консультация</p>
        <h2 id="contact-form-title">Запись на консультацию</h2>
        <p className="modal-intro">Оставьте заявку — мы свяжемся с вами и подберём удобное время. Стоимость первой консультации — <strong>1 500 ₽</strong>, 60 минут, онлайн.</p>
        <form onSubmit={handleSubmit}>
          <fieldset className="contact-fieldset">
            <legend>Как с вами связаться?</legend>
            <div className="contact-methods">
              <button className={`contact-method ${contactMethod === 'max' ? 'is-selected' : ''}`} type="button" onClick={() => setContactMethod('max')}><Smartphone size={17} /> MAX</button>
              <button className={`contact-method ${contactMethod === 'telegram' ? 'is-selected' : ''}`} type="button" onClick={() => setContactMethod('telegram')}><Send size={17} /> Telegram</button>
              <button className={`contact-method ${contactMethod === 'whatsapp' ? 'is-selected' : ''}`} type="button" onClick={() => setContactMethod('whatsapp')}><MessageCircle size={17} /> WhatsApp</button>
              <button className={`contact-method ${contactMethod === 'call' ? 'is-selected' : ''}`} type="button" onClick={() => setContactMethod('call')}><Phone size={17} /> Звонок</button>
            </div>
          </fieldset>
          <label className="form-label" htmlFor="contact-name">Ваше имя</label>
          <input id="contact-name" name="name" type="text" placeholder="Как к вам обращаться" value={formData.name} onChange={handleNameChange} required />
          <label className="form-label" htmlFor="contact-phone">Номер телефона</label>
          <input id="contact-phone" name="phone" type="tel" placeholder="+7 900 000-00-00" value={formData.phone} onChange={handlePhoneChange} required />
          <label className="form-label" htmlFor="contact-comment">Комментарий <span>(необязательно)</span></label>
          <textarea id="contact-comment" name="comment" placeholder="Например, кратко о том, что вас беспокоит или в какое время удобно связаться" value={formData.comment} onChange={handleCommentChange} rows={4} />
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          <button className="button button-primary form-submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>Записаться на консультацию <ArrowRight size={17} /></button>
        </form>
      </section>
    </div>
  );
}

function ThankYouPage({ onBack }: { onBack: () => void }) {
  return (
    <main className="thank-you-page">
      <div className="thank-you-card">
        <span className="thank-you-mark"><Check size={28} /></span>
        <p className="eyebrow">Заявка отправлена</p>
        <h1>Спасибо за доверие</h1>
        <p>Мы получили вашу заявку и свяжемся с вами, чтобы подобрать удобное время консультации.</p>
        <button className="button button-primary" type="button" onClick={onBack}>Вернуться к странице</button>
      </div>
    </main>
  );
}

function App({ isThankYouEntry = false }: { isThankYouEntry?: boolean }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isThankYou] = useState<boolean>(isThankYouEntry);
  const [showActionBar, setShowActionBar] = useState(false);

  useEffect(() => {
    const updateActionBarVisibility = (): void => {
      const trigger = document.getElementById('uznaete-sebya');
      setShowActionBar(Boolean(trigger) && trigger!.getBoundingClientRect().top <= window.innerHeight * 0.7);
    };

    updateActionBarVisibility();
    window.addEventListener('scroll', updateActionBarVisibility, { passive: true });
    window.addEventListener('resize', updateActionBarVisibility);
    return () => {
      window.removeEventListener('scroll', updateActionBarVisibility);
      window.removeEventListener('resize', updateActionBarVisibility);
    };
  }, []);

  useEffect(() => {
    const scrollToHashTarget = (): void => {
      const targetId = window.location.hash.slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const frameId = window.requestAnimationFrame(scrollToHashTarget);
    window.addEventListener('hashchange', scrollToHashTarget);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('hashchange', scrollToHashTarget);
    };
  }, []);

  const openForm = (): void => setIsFormOpen(true);
  const closeForm = (): void => setIsFormOpen(false);
  const handleSubmitted = (): void => {
    setIsFormOpen(false);
    window.location.assign('/thank-you.html');
  };
  const handleBack = (): void => {
    window.location.assign('/');
  };

  if (isThankYou) return <ThankYouPage onBack={handleBack} />;

  return (
    <div className="page" id="top">
      <header className="site-header">
        <div className="shell header-inner">
          <Logo />
          <div className="header-meta">
            <span>Психологическая помощь онлайн</span>
            <MessengerButtons compact />
          </div>
        </div>
      </header>

      <main>
        <section className="hero section-lavender">
          <div className="hero-orb hero-orb-left" />
          <div className="hero-orb hero-orb-right" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <h1>Психолог после измены <span>— онлайн</span></h1>
              <p className="hero-lead">
                Поможем справиться с болью предательства, разобраться в своих чувствах и понять, как жить дальше.
              </p>
              <ul className="hero-list">
                <li><Check size={15} /> Онлайн · 60 минут</li>
                <li><Check size={15} /> Стоимость консультации — 1 500 ₽</li>
                <li><Check size={15} /> Не почувствуете пользы — вернём деньги</li>
              </ul>
              <BookingButton onOpen={openForm} />
            </div>
            <div className="hero-visual">
              <div className="image-frame hero-frame">
                <img src={heroImage} alt="Женщина задумалась у окна" />
              </div>
              <div className="image-note">
                <span className="note-dot" />
                <span>Здесь можно быть собой</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-white pain-section" id="uznaete-sebya">
          <div className="shell narrow-shell">
            <div className="section-heading centered">
              <h2>Узнаёте себя?</h2>
              <p>Даже если внешне всё продолжается как обычно, внутри может быть очень много боли, вопросов и одиночества.</p>
            </div>
            <div className="pain-grid">
              {painPoints.map((point, index) => (
                <div className="pain-card" key={point}>
                  <span className="card-number">0{index + 1}</span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
            <p className="section-footnote">Даже если измена произошла давно, боль и переживания могут сохраняться долгое время.</p>
          </div>
        </section>

        <section className="section section-soft reason-section" id="pochemu-tyazhelo">
          <div className="shell narrow-shell text-shell">
            <h2>Почему после измены так тяжело?</h2>
            <div className="reason-copy">
              <p>Измена разрушает не только доверие к близкому человеку, но и привычное ощущение безопасности в отношениях.</p>
              <p>Вы можете снова и снова возвращаться мыслями к произошедшему, искать причины измены и сомневаться в себе.</p>
              <p>Особенно трудно, когда не понимаешь, стоит ли сохранять отношения или пора отпустить их.</p>
              <p>Иногда самостоятельно справиться с этими переживаниями бывает трудно.</p>
            </div>
          </div>
        </section>

        <section className="section section-white support-section" id="chem-pomozhet">
          <div className="shell narrow-shell">
            <div className="section-heading centered">
              <h2>Чем поможет психолог?</h2>
            </div>
            <div className="support-list">
              {supportPoints.map((point, index) => (
                <div className="support-row" key={point}>
                  <span className="support-index">0{index + 1}</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-lavender process-section" id="kak-prohodit">
          <div className="shell">
            <div className="section-heading centered process-heading">
              <h2>Как проходит<br />консультация?</h2>
            </div>
            <div className="process-grid">
              {steps.map(({ title, text }, index) => (
                <article className="process-card" key={title}>
                  <div className="process-topline">
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="center-button"><BookingButton onOpen={openForm} /></div>
          </div>
        </section>

        <section className="section section-white about-section" id="prostranstvo">
          <div className="shell about-grid">
            <div className="image-frame about-frame">
              <img src={spaceImage} alt="Спокойное пространство для разговора" />
              <div className="frame-caption"><span /> онлайн-консультации из любой точки</div>
            </div>
            <div className="about-copy">
              <h2>Пространство<br />психологии</h2>
              <p>Мы помогаем людям получать психологическую поддержку, когда в жизни происходят сложные события.</p>
              <p>Вы можете открыто говорить о своих чувствах и переживаниях без страха осуждения.</p>
              <p className="about-important-title">Что важно в нашей работе</p>
              <ul className="about-list">
                <li>Индивидуальный подбор психолога под вашу ситуацию.</li>
                <li>Конфиденциальность консультаций.</li>
                <li>Бережное отношение без осуждения.</li>
                <li>Профессиональная психологическая помощь.</li>
                <li>Вы можете начать с разговора о том, что чувствуете сейчас.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section price-section section-lavender-strong" id="stoimost">
          <div className="shell price-layout">
            <div className="price-card">
              <div className="price">1 500 <span>₽</span></div>
              <p className="price-description">Индивидуальная онлайн-консультация<br />с психологом</p>
              <div className="price-divider" />
              <div className="price-details">
                <span><Clock3 size={16} /> Продолжительность — 60 минут.</span>
              </div>
              <BookingButton onOpen={openForm} />
            </div>
            <div className="guarantee">
              <ShieldCheck size={18} />
              <div><strong>Гарантия возврата денег</strong><span>Если после консультации вы почувствуете, что она не была для вас полезной, мы вернём стоимость консультации.</span></div>
            </div>
          </div>
        </section>

        <section className="section section-white booking-section" id="kak-zapisatsya">
          <div className="shell narrow-shell">
            <div className="section-heading centered">
              <h2>Как записаться на<br />консультацию?</h2>
            </div>
            <div className="booking-grid">
              {bookingSteps.map(({ number, title, text }) => (
                <article className="booking-card" key={number}>
                  <span className="booking-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="center-button"><BookingButton onOpen={openForm} /></div>
          </div>
        </section>

        <section className="closing-section" id="ne-v-odinochku">
          <div className="closing-orb" />
          <div className="shell closing-grid">
            <div className="closing-copy">
              <h2>Необязательно<br />переживать измену<br />в одиночку</h2>
              <p>Если вам трудно справиться с болью предательства, восстановить доверие или понять, как жить дальше, вы можете обратиться за профессиональной психологической поддержкой.</p>
              <button className="button button-light" type="button" onClick={openForm}>Записаться на консультацию <ArrowRight size={16} /></button>
            </div>
            <div className="image-frame closing-frame">
              <img src={closingImage} alt="Спокойная прогулка в осеннем парке" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <Logo />
          <span>Психологическая помощь онлайн</span>
          <MessengerButtons />
        </div>
      </footer>
      {isFormOpen && <ContactForm onClose={closeForm} onSubmitted={handleSubmitted} />}
      <button
        className={`button button-primary desktop-floating-cta${isFormOpen ? ' is-hidden' : ''}`}
        type="button"
        onClick={openForm}
      >
        Записаться на консультацию
        <ArrowRight size={17} strokeWidth={1.8} />
      </button>
      <div className={`mobile-action-bar${isFormOpen || !showActionBar ? ' is-hidden' : ''}`} aria-hidden={isFormOpen || !showActionBar}>
        <button className="mobile-bar-booking" type="button" onClick={openForm}>
          Записаться на консультацию
        </button>
        <a
          className="mobile-bar-max"
          href="https://max.ru/u/f9LHodD0cOIKokIuWjhsXc-0eFyenee1irAqLiCcWJU3FF1zKLVIGgjhuHE"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в MAX"
        >
          <MessageCircle size={16} />
          Написать в MAX
        </a>
      </div>
    </div>
  );
}

export default App;
