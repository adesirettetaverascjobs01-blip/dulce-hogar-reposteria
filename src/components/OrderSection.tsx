import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  Mail,
  Minus,
  Package,
  Phone,
  Plus,
  RotateCcw,
  User,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  ORDER_FORM_PRODUCTS,
  PRODUCTS,
  buildWhatsAppUrl,
  formatRD,
} from '../data/bakeryData';
import { PageId } from './Header';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OrderSectionProps {
  quantities: Record<string, number>;
  onUpdateQuantity: (productId: string, nextQuantity: number) => void;
  onResetOrder: () => void;
  onNavigate: (page: PageId) => void;
}

interface OrderFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  product?: string;
  deliveryDate?: string;
}

interface ConfirmedOrderSummary {
  fullName: string;
  phone: string;
  email: string;
  productLabel: string;
  additionalItems: { name: string; quantity: number; price: number; subtotal: number }[];
  deliveryDate: string;
  notes: string;
  whatsappMessage: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function OrderSection({
  quantities,
  onUpdateQuantity,
  onResetOrder,
  onNavigate,
}: OrderSectionProps) {
  const initialDropdownId = useMemo(() => {
    const matched = ORDER_FORM_PRODUCTS.find(
      (item) => (quantities[item.id] ?? 0) > 0
    );
    return matched ? matched.id : '';
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [selectedProductId, setSelectedProductId] =
    useState<string>(initialDropdownId);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');
  const [fieldErrors, setFieldErrors] = useState<OrderFormErrors>({});
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false);
  const [confirmedOrder, setConfirmedOrder] =
    useState<ConfirmedOrderSummary | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const productSelectRef = useRef<HTMLSelectElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const todayIso = getLocalTodayIso();

  // Keep dropdown synchronized if a core product is added from the quick list while dropdown is empty
  useEffect(() => {
    if (!selectedProductId) {
      const matched = ORDER_FORM_PRODUCTS.find(
        (item) => (quantities[item.id] ?? 0) > 0
      );
      if (matched) {
        setSelectedProductId(matched.id);
        setFieldErrors((prev) => ({ ...prev, product: undefined }));
      }
    }
  }, [quantities, selectedProductId]);

  const selectedDropdownProduct = useMemo(
    () =>
      ORDER_FORM_PRODUCTS.find((item) => item.id === selectedProductId) ?? null,
    [selectedProductId]
  );

  const selectedItems = PRODUCTS.filter(
    (product) => (quantities[product.id] ?? 0) > 0
  ).map((product) => ({
    ...product,
    quantity: quantities[product.id] ?? 0,
    subtotal: product.price * (quantities[product.id] ?? 0),
  }));

  const additionalCatalogItems = selectedItems.filter(
    (item) => item.id !== selectedProductId
  );

  const totalAmount = useMemo(() => {
    if (selectedItems.length > 0) {
      const hasSelectedInList =
        selectedDropdownProduct &&
        (quantities[selectedDropdownProduct.id] ?? 0) > 0;
      const listTotal = selectedItems.reduce(
        (sum, item) => sum + item.subtotal,
        0
      );
      return hasSelectedInList || !selectedDropdownProduct
        ? listTotal
        : listTotal + selectedDropdownProduct.price;
    }
    return selectedDropdownProduct ? selectedDropdownProduct.price : 0;
  }, [selectedItems, selectedDropdownProduct, quantities]);

  const liveDraftMessage = useMemo(() => {
    const productLines: string[] = [];

    if (selectedDropdownProduct) {
      const qtyForMain = quantities[selectedDropdownProduct.id] ?? 1;
      productLines.push(
        `• ${qtyForMain}x ${selectedDropdownProduct.optionLabel}`
      );
    }

    for (const item of additionalCatalogItems) {
      productLines.push(
        `• ${item.quantity}x ${item.name} (${formatRD(item.price)}) = ${formatRD(item.subtotal)}`
      );
    }

    if (productLines.length === 0) {
      productLines.push(
        '• (Selecciona el producto que deseas solicitar en el formulario)'
      );
    }

    const lines = [
      `Hola ${BUSINESS_INFO.name}, quiero solicitar el siguiente pedido:`,
      '',
      ...productLines,
      '',
      totalAmount > 0 ? `Total estimado: ${formatRD(totalAmount)}` : '',
      '',
      `Nombre completo: ${customerName.trim() || 'Por completar'}`,
      `Teléfono: ${customerPhone.trim() || 'Por completar'}`,
      `Correo electrónico: ${customerEmail.trim() || 'Por completar'}`,
      `Fecha de entrega: ${deliveryDate || 'Por seleccionar'}`,
      notes.trim() ? `Comentarios adicionales: ${notes.trim()}` : '',
    ].filter((line, idx, arr) => {
      if (line === '' && (idx === arr.length - 1 || arr[idx - 1] === '')) {
        return false;
      }
      return true;
    });

    return lines.join('\n');
  }, [
    selectedDropdownProduct,
    additionalCatalogItems,
    quantities,
    totalAmount,
    customerName,
    customerPhone,
    customerEmail,
    deliveryDate,
    notes,
  ]);

  const validateFields = (values: {
    name: string;
    phone: string;
    email: string;
    productId: string;
    date: string;
  }): OrderFormErrors => {
    const errors: OrderFormErrors = {};

    if (!values.name.trim()) {
      errors.fullName = 'Por favor, introduce tu nombre.';
    }

    const trimmedPhone = values.phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (!trimmedPhone) {
      errors.phone = 'Este campo es obligatorio.';
    } else if (digitsOnly.length < 7) {
      errors.phone = 'Introduce un número de teléfono válido (mínimo 7 dígitos).';
    }

    const trimmedEmail = values.email.trim();
    if (!trimmedEmail) {
      errors.email = 'Este campo es obligatorio.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = 'Introduce un correo electrónico válido.';
    }

    if (!values.productId) {
      errors.product = 'Selecciona el producto que deseas solicitar.';
    }

    if (!values.date) {
      errors.deliveryDate = 'Selecciona una fecha de entrega.';
    } else if (values.date < todayIso) {
      errors.deliveryDate = 'La fecha de entrega debe ser hoy o posterior.';
    }

    return errors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasTriedSubmit(true);

    const errors = validateFields({
      name: customerName,
      phone: customerPhone,
      email: customerEmail,
      productId: selectedProductId,
      date: deliveryDate,
    });

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      if (errors.fullName) {
        nameInputRef.current?.focus();
      } else if (errors.phone) {
        phoneInputRef.current?.focus();
      } else if (errors.email) {
        emailInputRef.current?.focus();
      } else if (errors.product) {
        productSelectRef.current?.focus();
      } else if (errors.deliveryDate) {
        dateInputRef.current?.focus();
      }
      return;
    }

    if (!selectedDropdownProduct) return;

    setConfirmedOrder({
      fullName: customerName.trim(),
      phone: customerPhone.trim(),
      email: customerEmail.trim(),
      productLabel: selectedDropdownProduct.optionLabel,
      additionalItems: additionalCatalogItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.subtotal,
      })),
      deliveryDate,
      notes: notes.trim(),
      whatsappMessage: liveDraftMessage,
    });

    window.setTimeout(() => {
      confirmationRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  const handleFieldChange = (
    field: keyof OrderFormErrors,
    nextValues: {
      name?: string;
      phone?: string;
      email?: string;
      productId?: string;
      date?: string;
    }
  ) => {
    const merged = {
      name: nextValues.name ?? customerName,
      phone: nextValues.phone ?? customerPhone,
      email: nextValues.email ?? customerEmail,
      productId: nextValues.productId ?? selectedProductId,
      date: nextValues.date ?? deliveryDate,
    };

    if (hasTriedSubmit) {
      const updatedErrors = validateFields(merged);
      setFieldErrors((prev) => ({
        ...prev,
        [field]: updatedErrors[field],
      }));
    } else if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.whatsappMessage);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleEditOrder = () => {
    setConfirmedOrder(null);
  };

  const handleStartNew = () => {
    setConfirmedOrder(null);
    setHasTriedSubmit(false);
    setFieldErrors({});
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setSelectedProductId('');
    setDeliveryDate('');
    setNotes('');
    onResetOrder();
  };

  return (
    <section
      id="pedidos"
      className="py-12 sm:py-16 bg-gradient-to-b from-[#DCF0FA] to-[#BFE2F5] text-[#2C1018] min-h-[75vh] overflow-x-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('inicio');
            }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8D1734] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al inicio
          </a>

          <a
            href="#productos"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('productos');
            }}
            className="text-xs sm:text-sm font-semibold text-[#8D1734] underline underline-offset-4"
          >
            Ver fotos y menú completo
          </a>
        </div>

        <div className="max-w-2xl mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#8D1734]">
            Encargos directos por WhatsApp
          </p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#9E1B3B] text-balance">
            Pedidos
          </h1>
          <p className="mt-3 text-base text-[#2C1018] leading-relaxed">
            Completa el formulario con tus datos y el producto que deseas
            solicitar. Validaremos tu información al instante y prepararemos el
            mensaje listo para que lo envíes por WhatsApp al{' '}
            <span className="font-semibold tabular-nums">
              {BUSINESS_INFO.whatsappDisplay}
            </span>
            .
          </p>
        </div>

        {confirmedOrder ? (
          <div
            ref={confirmationRef}
            role="status"
            aria-live="polite"
            className="bg-white rounded-3xl border border-[#9ACFE9] p-6 sm:p-8 max-w-3xl shadow-md"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#F8D568] text-[#8D1734] flex items-center justify-center shrink-0">
                <Check className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#9E1B3B]">
                  ¡Tu solicitud está preparada!
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#4A2631] leading-relaxed">
                  Hemos validado todos tus datos y preparado el resumen de tu
                  pedido. Como este sitio no almacena ni envía pedidos
                  automáticamente, revisa los datos abajo y presiona{' '}
                  <strong className="font-semibold text-[#2C1018]">
                    Enviar pedido por WhatsApp
                  </strong>{' '}
                  para enviarlo tú mismo al{' '}
                  <strong className="font-bold text-[#2C1018] tabular-nums">
                    {BUSINESS_INFO.whatsappDisplay}
                  </strong>
                  .
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-[#F4FAFE] border border-[#BFE2F5] p-5">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#8D1734] mb-4">
                Resumen de tu solicitud
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <User
                    className="w-4 h-4 text-[#9E1B3B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#4A2631]">
                      Nombre completo
                    </dt>
                    <dd className="font-bold text-[#2C1018] break-words">
                      {confirmedOrder.fullName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone
                    className="w-4 h-4 text-[#9E1B3B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#4A2631]">
                      Número de teléfono
                    </dt>
                    <dd className="font-bold text-[#2C1018] tabular-nums">
                      {confirmedOrder.phone}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail
                    className="w-4 h-4 text-[#9E1B3B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold text-[#4A2631]">
                      Correo electrónico
                    </dt>
                    <dd className="font-bold text-[#2C1018] break-all">
                      {confirmedOrder.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar
                    className="w-4 h-4 text-[#9E1B3B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#4A2631]">
                      Fecha de entrega
                    </dt>
                    <dd className="font-bold text-[#2C1018] tabular-nums">
                      {confirmedOrder.deliveryDate}
                    </dd>
                  </div>
                </div>

                <div className="sm:col-span-2 flex items-start gap-2.5 pt-2 border-t border-[#BFE2F5]/70">
                  <Package
                    className="w-4 h-4 text-[#9E1B3B] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#4A2631]">
                      Producto solicitado
                    </dt>
                    <dd className="font-bold text-[#9E1B3B]">
                      {confirmedOrder.productLabel}
                    </dd>
                    {confirmedOrder.additionalItems.length > 0 && (
                      <ul className="mt-1.5 space-y-1 text-xs text-[#2C1018]">
                        {confirmedOrder.additionalItems.map((extra) => (
                          <li key={extra.name}>
                            + {extra.quantity}x {extra.name} (
                            {formatRD(extra.subtotal)})
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {confirmedOrder.notes && (
                  <div className="sm:col-span-2 pt-2 border-t border-[#BFE2F5]/70">
                    <dt className="text-xs font-semibold text-[#4A2631]">
                      Comentarios adicionales
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#2C1018] whitespace-pre-wrap">
                      {confirmedOrder.notes}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold text-[#4A2631] mb-2">
                Mensaje preparado para WhatsApp:
              </p>
              <pre className="p-4 rounded-2xl bg-[#8D1734] text-white text-xs sm:text-sm whitespace-pre-wrap font-sans leading-relaxed">
                {confirmedOrder.whatsappMessage}
              </pre>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(confirmedOrder.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl shadow-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9E1B3B]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Enviar pedido por WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#8D1734] bg-[#F8D568] hover:bg-[#F3C846] rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    ¡Mensaje copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    Copiar mensaje
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleEditOrder}
                className="min-h-[48px] inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-[#8D1734] border border-[#9ACFE9] hover:bg-[#F4FAFE] rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
              >
                Editar datos
              </button>

              <button
                type="button"
                onClick={handleStartNew}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#4A2631] hover:text-[#9E1B3B] rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Nuevo pedido
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Step 1: Order Form with the 6 required fields & per-field validation */}
            <form
              id="formulario-pedidos"
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 bg-white rounded-3xl border border-[#9ACFE9] p-5 sm:p-7 shadow-sm min-w-0"
            >
              <div className="pb-4 border-b border-[#E4F3FC]">
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#2C1018]">
                  1. Completa tu solicitud de pedido
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#4A2631]">
                  Los campos marcados con{' '}
                  <span className="font-bold text-[#9E1B3B]">*</span> son
                  obligatorios.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {/* 1. Nombre completo */}
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-sm font-semibold text-[#2C1018] mb-1.5"
                  >
                    Nombre completo <span className="text-[#9E1B3B]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="order-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCustomerName(val);
                      handleFieldChange('fullName', { name: val });
                    }}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={
                      fieldErrors.fullName ? 'order-name-error' : undefined
                    }
                    placeholder="Ej. María Rodríguez"
                    className={`w-full min-w-0 min-h-[46px] px-3.5 py-2.5 text-base text-[#2C1018] rounded-xl placeholder:text-[#7E96A5] focus:outline-none focus:ring-2 ${
                      fieldErrors.fullName
                        ? 'bg-[#FFF5F7] border-2 border-[#9E1B3B] focus:ring-[#9E1B3B]'
                        : 'bg-[#F4FAFE] border border-[#BFE2F5] focus:ring-[#9E1B3B]'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p
                      id="order-name-error"
                      role="alert"
                      className="mt-1.5 text-xs sm:text-sm font-semibold text-[#9E1B3B]"
                    >
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. Número de teléfono & 3. Correo electrónico */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <label
                      htmlFor="order-phone"
                      className="block text-sm font-semibold text-[#2C1018] mb-1.5"
                    >
                      Número de teléfono{' '}
                      <span className="text-[#9E1B3B]">*</span>
                    </label>
                    <input
                      ref={phoneInputRef}
                      id="order-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={customerPhone}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomerPhone(val);
                        handleFieldChange('phone', { phone: val });
                      }}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={
                        fieldErrors.phone ? 'order-phone-error' : undefined
                      }
                      placeholder="Ej. 809-555-1234"
                      className={`w-full min-w-0 min-h-[46px] px-3.5 py-2.5 text-base text-[#2C1018] rounded-xl placeholder:text-[#7E96A5] focus:outline-none focus:ring-2 ${
                        fieldErrors.phone
                          ? 'bg-[#FFF5F7] border-2 border-[#9E1B3B] focus:ring-[#9E1B3B]'
                          : 'bg-[#F4FAFE] border border-[#BFE2F5] focus:ring-[#9E1B3B]'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p
                        id="order-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs sm:text-sm font-semibold text-[#9E1B3B]"
                      >
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="order-email"
                      className="block text-sm font-semibold text-[#2C1018] mb-1.5"
                    >
                      Correo electrónico{' '}
                      <span className="text-[#9E1B3B]">*</span>
                    </label>
                    <input
                      ref={emailInputRef}
                      id="order-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={customerEmail}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomerEmail(val);
                        handleFieldChange('email', { email: val });
                      }}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? 'order-email-error' : undefined
                      }
                      placeholder="Ej. maria@correo.com"
                      className={`w-full min-w-0 min-h-[46px] px-3.5 py-2.5 text-base text-[#2C1018] rounded-xl placeholder:text-[#7E96A5] focus:outline-none focus:ring-2 ${
                        fieldErrors.email
                          ? 'bg-[#FFF5F7] border-2 border-[#9E1B3B] focus:ring-[#9E1B3B]'
                          : 'bg-[#F4FAFE] border border-[#BFE2F5] focus:ring-[#9E1B3B]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        id="order-email-error"
                        role="alert"
                        className="mt-1.5 text-xs sm:text-sm font-semibold text-[#9E1B3B]"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. Producto que desea solicitar & 5. Fecha de entrega */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <label
                      htmlFor="order-product"
                      className="block text-sm font-semibold text-[#2C1018] mb-1.5"
                    >
                      Producto que desea solicitar{' '}
                      <span className="text-[#9E1B3B]">*</span>
                    </label>
                    <select
                      ref={productSelectRef}
                      id="order-product"
                      name="product"
                      required
                      value={selectedProductId}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedProductId(val);
                        handleFieldChange('product', { productId: val });
                      }}
                      aria-invalid={Boolean(fieldErrors.product)}
                      aria-describedby={
                        fieldErrors.product ? 'order-product-error' : undefined
                      }
                      className={`w-full min-w-0 min-h-[46px] px-3.5 py-2.5 text-base text-[#2C1018] rounded-xl focus:outline-none focus:ring-2 ${
                        fieldErrors.product
                          ? 'bg-[#FFF5F7] border-2 border-[#9E1B3B] focus:ring-[#9E1B3B]'
                          : 'bg-[#F4FAFE] border border-[#BFE2F5] focus:ring-[#9E1B3B]'
                      }`}
                    >
                      <option value="">Selecciona un producto...</option>
                      {ORDER_FORM_PRODUCTS.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.optionLabel}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.product && (
                      <p
                        id="order-product-error"
                        role="alert"
                        className="mt-1.5 text-xs sm:text-sm font-semibold text-[#9E1B3B]"
                      >
                        {fieldErrors.product}
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="order-date"
                      className="block text-sm font-semibold text-[#2C1018] mb-1.5"
                    >
                      Fecha de entrega{' '}
                      <span className="text-[#9E1B3B]">*</span>
                    </label>
                    <input
                      ref={dateInputRef}
                      id="order-date"
                      name="deliveryDate"
                      type="date"
                      required
                      min={todayIso}
                      value={deliveryDate}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDeliveryDate(val);
                        handleFieldChange('deliveryDate', { date: val });
                      }}
                      aria-invalid={Boolean(fieldErrors.deliveryDate)}
                      aria-describedby={
                        fieldErrors.deliveryDate
                          ? 'order-date-error'
                          : undefined
                      }
                      className={`w-full min-w-0 max-w-full min-h-[46px] px-3.5 py-2.5 text-base text-[#2C1018] rounded-xl focus:outline-none focus:ring-2 ${
                        fieldErrors.deliveryDate
                          ? 'bg-[#FFF5F7] border-2 border-[#9E1B3B] focus:ring-[#9E1B3B]'
                          : 'bg-[#F4FAFE] border border-[#BFE2F5] focus:ring-[#9E1B3B]'
                      }`}
                    />
                    {fieldErrors.deliveryDate && (
                      <p
                        id="order-date-error"
                        role="alert"
                        className="mt-1.5 text-xs sm:text-sm font-semibold text-[#9E1B3B]"
                      >
                        {fieldErrors.deliveryDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* 6. Comentarios adicionales */}
                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-sm font-semibold text-[#2C1018] mb-1.5"
                  >
                    Comentarios adicionales (opcional)
                  </label>
                  <textarea
                    id="order-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Dedicatoria: Feliz Cumpleaños Mamá, detalles de sabor o recogida a las 3:00 p. m."
                    className="w-full min-w-0 px-3.5 py-2.5 text-base text-[#2C1018] bg-[#F4FAFE] border border-[#BFE2F5] rounded-xl placeholder:text-[#7E96A5] focus:outline-none focus:ring-2 focus:ring-[#9E1B3B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-[#9E1B3B] hover:bg-[#7F122D] rounded-xl shadow-md transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9E1B3B]"
                >
                  <Check className="w-5 h-5" aria-hidden="true" />
                  Preparar pedido
                </button>

                <p className="text-xs text-[#4A2631] text-center">
                  Al validar tus datos verás el resumen completo y el enlace
                  para enviar tu pedido por WhatsApp al{' '}
                  <span className="tabular-nums">
                    {BUSINESS_INFO.whatsappDisplay}
                  </span>
                  .
                </p>
              </div>
            </form>

            {/* Step 2: Live WhatsApp preview & optional additional catalog items */}
            <div className="lg:col-span-5 space-y-6 min-w-0">
              {/* Live WhatsApp Message Preview in Deep Cherry */}
              <div className="bg-[#8D1734] text-white rounded-3xl p-5 sm:p-6 shadow-md">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F8D568]">
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Vista previa de tu mensaje a WhatsApp</span>
                  </div>
                  <span className="text-xs text-white/85 tabular-nums shrink-0">
                    {BUSINESS_INFO.whatsappDisplay}
                  </span>
                </div>

                <div className="mt-3.5 p-4 rounded-2xl bg-[#6B0E25] border border-white/15 text-xs sm:text-sm text-white whitespace-pre-wrap leading-relaxed font-sans">
                  {liveDraftMessage}
                </div>
              </div>

              {/* Optional visual selector to add extra items or adjust quantities */}
              <div className="bg-white rounded-3xl border border-[#9ACFE9] p-5 sm:p-6 shadow-sm">
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#E4F3FC]">
                  <div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-[#2C1018]">
                      2. Ajustar cantidades o agregar extras
                    </h2>
                    <p className="text-xs text-[#4A2631]">
                      Opcional si deseas sumar más unidades del catálogo.
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#9E1B3B] tabular-nums shrink-0">
                    {formatRD(totalAmount)}
                  </span>
                </div>

                <ul className="divide-y divide-[#E4F3FC] max-h-[340px] overflow-y-auto pr-1">
                  {PRODUCTS.map((product) => {
                    const qty = quantities[product.id] ?? 0;

                    return (
                      <li
                        key={product.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-full overflow-hidden bg-[#E4F3FC] border-2 border-[#F8D568] shrink-0">
                            <ResilientImage
                              src={product.image}
                              alt={product.imageAlt}
                              fallbackTitle={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#2C1018] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#4A2631] tabular-nums">
                              {formatRD(product.price)} · {product.unitLabel}
                            </p>
                          </div>
                        </div>

                        <div className="inline-flex items-center border border-[#BFE2F5] rounded-xl bg-[#F4FAFE] shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(product.id, Math.max(0, qty - 1))
                            }
                            aria-label={`Disminuir cantidad de ${product.name}`}
                            className="w-10 h-10 inline-flex items-center justify-center text-[#9E1B3B] hover:bg-[#F8D568]/60 rounded-l-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                          >
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <span
                            aria-label={`Cantidad de ${product.name}`}
                            className="w-7 text-center text-sm font-bold text-[#2C1018] tabular-nums"
                          >
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(product.id, qty + 1)
                            }
                            aria-label={`Aumentar cantidad de ${product.name}`}
                            className="w-10 h-10 inline-flex items-center justify-center text-[#9E1B3B] hover:bg-[#F8D568]/60 rounded-r-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1B3B]"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
