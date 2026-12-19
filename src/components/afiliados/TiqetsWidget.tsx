'use client';

import { memo } from 'react';
import type { TiqetsWidgetConfig } from '@/data/bookings';

/**
 * Widget de disponibilidad de Tiqets.
 *
 * Los `data-*` se mantienen como los entrega Tiqets. El componente sólo
 * controla el contenedor para que el grid pueda encoger sin provocar
 * overflow; el contenido lo hidrata su loader cuando hay consentimiento.
 */
interface TiqetsWidgetProps extends TiqetsWidgetConfig {
  /**
   * `data-language`. Sin él, el loader usa el idioma del navegador; en una
   * página en español conviene fijarlo para que el widget no salga en otro.
   */
  language?: string;
}

function TiqetsWidgetImpl({
  productId,
  partner,
  campaign,
  layout,
  orientation,
  language,
}: TiqetsWidgetProps) {
  return (
    <div className="h-full min-w-0 overflow-hidden">
      <div
        className="min-w-0"
        data-tiqets-widget="availability"
        data-layout={layout}
        data-orientation={orientation}
        data-product-id={productId}
        data-partner={partner}
        data-tq-campaign={campaign}
        data-language={language}
        suppressHydrationWarning
      />
    </div>
  );
}

export const TiqetsWidget = memo(TiqetsWidgetImpl);
