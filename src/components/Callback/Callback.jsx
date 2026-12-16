import React, { useState, useLayoutEffect, useRef, useEffect } from 'react';
import styles from './Callback.module.css';
import { useTranslation } from 'react-i18next';
import { sendLeadToMacroCRM, showFlashMessage } from '../../utils/macroCRM';
import { formSync } from '../../hooks/useFormSync';
import { SmartPhoneInput } from '../SmartPhoneInput';
import { validateAndFormatName, isValidName } from '../../utils/nameValidation';
const imgPath = (name) => `/img/Callback/${name}`;

// Все данные остаются с дублированием, как было в вашем рабочем варианте
const leftImages = [
  { 'name': 'l-1.webp', 'width': '13vw', 'height': '328px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'l-2.webp', 'width': '13vw', 'height': '272px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'l-3.webp', 'width': '13vw', 'height': '211px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'l-4.webp', 'width': '13vw', 'height': '149px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'l-1.webp', 'width': '13vw', 'height': '328px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'l-2.webp', 'width': '13vw', 'height': '272px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'l-3.webp', 'width': '13vw', 'height': '211px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'l-4.webp', 'width': '13vw', 'height': '149px', 'posX': '0px', 'posY': '0px', 'size': 'cover' }
];
const midImages = [
  { 'name': 'm-1.webp', 'width': '13vw', 'height': '210px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'm-2.webp', 'width': '13vw', 'height': '328px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'm-3.webp', 'width': '13vw', 'height': '204px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'm-4.webp', 'width': '13vw', 'height': '346px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'm-1.webp', 'width': '13vw', 'height': '210px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'm-2.webp', 'width': '13vw', 'height': '328px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'm-3.webp', 'width': '13vw', 'height': '204px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'm-4.webp', 'width': '13vw', 'height': '346px', 'posX': '0px', 'posY': '0px', 'size': 'cover' }
];
const rightImages = [
  { 'name': 'r-1.webp', 'width': '13vw', 'height': '328px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'r-2.webp', 'width': '13vw', 'height': '164px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'r-3.webp', 'width': '13vw', 'height': '268px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'r-4.webp', 'width': '13vw', 'height': '255px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'r-1.webp', 'width': '13vw', 'height': '328px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'r-2.webp', 'width': '13vw', 'height': '164px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'r-3.webp', 'width': '13vw', 'height': '268px', 'posX': '0px', 'posY': '0px', 'size': 'cover' },
  { 'name': 'r-4.webp', 'width': '13vw', 'height': '255px', 'posX': '0px', 'posY': '0px', 'size': 'cover' }
];

const Callback = () => {
  const { t } = useTranslation();
  const [consent, setConsent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPhoneValid, setIsPhoneValid] = useState(false);

  // Ваши ref'ы, которые работают
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const midColRef = useRef(null);
  const rightColRef = useRef(null);

  // Ref для хранения финального смещения. ОН НАМ НУЖЕН.
  const finalTranslateRef = useRef({ left: 0, mid: 0, right: 0 });

  // Синхронизация с CallbackMini
  useEffect(() => {
    const unsubscribe = formSync.subscribe((syncData) => {
      setFormData(prev => ({
        ...prev,
        name: syncData.name || '',
        phone: syncData.phone || ''
      }));

      // Синхронизируем валидность телефона
      setIsPhoneValid(syncData.isPhoneValid || false);
    });

    // Загружаем начальные данные
    const initialData = formSync.getData();
    if (initialData.name || initialData.phone) {
      setFormData(prev => ({
        ...prev,
        name: initialData.name || '',
        phone: initialData.phone || ''
      }));
      setIsPhoneValid(initialData.isPhoneValid || false);
    }

    return unsubscribe;
  }, []);

  // Обработчик изменения поля имени
  const handleNameChange = (e) => {
    const value = validateAndFormatName(e.target.value);
    setFormData(prev => ({ ...prev, name: value }));

    // Синхронизируем с глобальным состоянием
    formSync.updateData('name', value);
  };

  // Обработчик изменения поля телефона
  const handlePhoneChange = (e) => {
    setFormData(prev => ({ ...prev, phone: e.target.value }));

    // Синхронизируем с глобальным состоянием
    formSync.updateData('phone', e.target.value);
  };

  // Обработчик изменения валидности телефона
  const handlePhoneValidation = (status) => {
    const isValid = status.isValid && status.isComplete;
    setIsPhoneValid(isValid);

    // Синхронизируем статус валидации
    formSync.updateValidation('phone', isValid);
  };

  // Обработчик отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!consent) {
      showFlashMessage('Необходимо согласиться с условиями обработки данных', 'warning');
      return;
    }

    if (!formData.name.trim()) {
      showFlashMessage('Пожалуйста, введите ваше имя', 'warning');
      return;
    }

    if (!isPhoneValid) {
      showFlashMessage('Пожалуйста, введите корректный номер телефона', 'warning');
      return;
    }

    setIsSubmitting(true);

    try {
      const leadData = {
        name: formData.name,
        phone: formData.phone,
        action: 'callback', // Тип заявки - обратный звонок
        channelMedium: 'Сайт-визитка oz-makon-business.gh.uz', // Метка источника
        message: `Заявка с сайта OzMakon. Имя: ${formData.name}, Телефон: ${formData.phone}`
      };

      // const result = await sendLeadToMacroCRM(leadData);
      const result = true;      

      // if (result.success) {
      if (result === true) {
        showFlashMessage('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.', 'success', 7000);

        // Очищаем форму после успешной отправки
        setFormData({ name: '', phone: '' });
        setConsent(false);

        // Очищаем синхронизированные данные
        formSync.clearData();
      } else {
        showFlashMessage(`Ошибка при отправке заявки: ${result.error || result.message}`, 'error');
      }
    } catch (error) {
      console.error('Ошибка отправки формы:', error);
      showFlashMessage('Произошла ошибка при отправке заявки. Попробуйте еще раз.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Используем useLayoutEffect для точных измерений
  useLayoutEffect(() => {
    const calculateFinalPositions = () => {
      // Эта функция вычисляет, на сколько нужно сдвинуть каждую колонку в конце,
      // чтобы последняя картинка оказалась внизу.
      // Смещение = Высота видимой части колонки - Высота всего контента колонки
      if (leftColRef.current) {
        finalTranslateRef.current.left = leftColRef.current.offsetHeight - leftColRef.current.scrollHeight;
      }
      if (midColRef.current) {
        finalTranslateRef.current.mid = midColRef.current.offsetHeight - midColRef.current.scrollHeight;
      }
      if (rightColRef.current) {
        finalTranslateRef.current.right = rightColRef.current.offsetHeight - rightColRef.current.scrollHeight;
      }
    };

    // Выполняем расчёт после первой отрисовки
    calculateFinalPositions();

    const handleScroll = () => {
      if (!sectionRef.current) return;

      const { top, height } = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Ваша рабочая логика расчёта прогресса, мы её не трогаем
      let progress = (windowHeight - top) / height;
      progress = Math.max(0, Math.min(1, progress));

      // Начальные точки из вашей рабочей версии
      const upStart = 600;
      const downStart = -1300;

      // Конечные точки - наше новое, точно вычисленное смещение
      const leftEnd = finalTranslateRef.current.left;
      const midEnd = finalTranslateRef.current.mid;
      const rightEnd = finalTranslateRef.current.right;

      // Плавный переход от начальной точки к конечной
      const translateLeft = upStart + (leftEnd - upStart) * progress;
      const translateMid = downStart + (midEnd - downStart) * progress;
      const translateRight = upStart + (rightEnd - upStart) * progress;

      if (leftColRef.current) leftColRef.current.style.transform = `translateY(${translateLeft}px)`;
      if (midColRef.current) midColRef.current.style.transform = `translateY(${translateMid}px)`;
      if (rightColRef.current) rightColRef.current.style.transform = `translateY(${translateRight}px)`;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', calculateFinalPositions); // Пересчёт на случай изменения размера окна

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', calculateFinalPositions);
    };
  }, []);

  return (
    // JSX ОСТАЁТСЯ ВАШ, С ДУБЛИРОВАНИЕМ
    <section className={styles.CallbackSection} ref={sectionRef} data-section="callback" id='contacts'>
      <div className={styles.CallbackWrapper} >

        <div className={styles.left}>
          <h2 className={styles.title}>{t('callback.title')}</h2>
          <h3 className={styles.subTitle}>{t('callback.subTitle')}</h3>
          <span className={styles.mainText}>
            {t('callback.mainText')}
          </span>
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleNameChange}
              placeholder={t('callback.namePlaceholder')}
              disabled={isSubmitting}
              required
              maxLength="50"
            />
            <SmartPhoneInput
              value={formData.phone}
              onChange={handlePhoneChange}
              onValidationChange={handlePhoneValidation}
              className={styles.input}
              name="phone"
              disabled={isSubmitting}
              required
            />
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
                className={styles.checkbox}
                disabled={isSubmitting}
                required
              />
              <span className={styles.customCheckbox}></span>
              <span className={styles.consentText}>
                {t('callback.agreement')}
                <a href={t('callback.politicsHref')} download="policy.docx" className={styles.politicsLink}>
                  {t('callback.politicsLink')}
                </a>
                {t('callback.agreement-end')}
              </span>
            </label>
            <button
              className={styles.button}
              type="submit"
              disabled={!consent || isSubmitting || !isValidName(formData.name) || !isPhoneValid}
            >
              {isSubmitting ? 'Отправка...' : t('callback.button')}
            </button>
          </form>
        </div>
        <div className={styles.right}>
          <div className={styles.grid}>
            <div className={styles.column} ref={leftColRef}>
              {leftImages.map((img, i) => (
                <div className={styles.gridItem} key={`left-1-${i}`} style={{ backgroundImage: `url(${imgPath(img.name)})`, minHeight: img.height, minWidth: img.width, backgroundPosition: `${img.posX} ${img.posY}`, backgroundSize: img.size }}></div>
              ))}
              {/* {leftImages.map((img, i) => (
                <div className={styles.gridItem} key={`left-2-${i}`} style={{ backgroundImage: `url(${imgPath(img.name)})`, minHeight: img.height, minWidth: img.width, backgroundPosition: `${img.posX} ${img.posY}`, backgroundSize: img.size }}></div>
              ))} */}
            </div>
            <div className={styles.column} ref={midColRef}>
              {midImages.map((img, i) => (
                <div className={styles.gridItem} key={`mid-1-${i}`} style={{ backgroundImage: `url(${imgPath(img.name)})`, minHeight: img.height, minWidth: img.width, backgroundPosition: `${img.posX} ${img.posY}`, backgroundSize: img.size }}></div>
              ))}
              {/* {midImages.map((img, i) => (
                <div className={styles.gridItem} key={`mid-2-${i}`} style={{ backgroundImage: `url(${imgPath(img.name)})`, minHeight: img.height, minWidth: img.width, backgroundPosition: `${img.posX} ${img.posY}`, backgroundSize: img.size }}></div>
              ))} */}
            </div>
            <div className={styles.column} ref={rightColRef}>
              {rightImages.map((img, i) => (
                <div className={styles.gridItem} key={`right-1-${i}`} style={{ backgroundImage: `url(${imgPath(img.name)})`, minHeight: img.height, minWidth: img.width, backgroundPosition: `${img.posX} ${img.posY}`, backgroundSize: img.size }}></div>
              ))}
              {/* {rightImages.map((img, i) => (
                <div className={styles.gridItem} key={`right-2-${i}`} style={{ backgroundImage: `url(${imgPath(img.name)})`, minHeight: img.height, minWidth: img.width, backgroundPosition: `${img.posX} ${img.posY}`, backgroundSize: img.size }}></div>
              ))} */}
            </div>
          </div>
        </div>
      </div>

    </section >
  );
};

export default Callback;