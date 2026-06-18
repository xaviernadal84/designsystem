import clsx from 'clsx';
import { FC, useEffect, useState } from 'react';

import { Button, Icon, Typography } from '@shared/components/atoms';
import { IconName } from '@shared/components/atoms/Icon/icons';

import './styles.css';
import { ModalProps, ModalVariant } from './types';

const ANIMATION_MS = 200;

const variantIcon: Record<ModalVariant, IconName> = {
  danger: 'trash',
  success: 'checkCircle',
  info: 'information'
};

export const Modal: FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  alert,
  actions = [],
  variant = 'danger',
  iconName,
  closeOnOverlayClick = true,
  showCloseButton = true,
  testId = 'test-id-modal'
}) => {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    setIsVisible(false);
    const timeout = setTimeout(() => setIsRendered(false), ANIMATION_MS);
    return () => clearTimeout(timeout);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isRendered) return null;

  const handleOverlayClick = () => {
    if (closeOnOverlayClick) onClose();
  };

  return (
    <div
      role="presentation"
      data-testid={testId}
      onClick={handleOverlayClick}
      className={clsx('modal-overlay', { 'is-open': isVisible })}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
        className={clsx('modal', { 'is-open': isVisible })}>
        {showCloseButton && (
          <button type="button" aria-label="Cerrar" className="modal-close" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        )}

        <div className={clsx('modal-icon', `modal-icon-${variant}`)}>
          <Icon name={iconName ?? variantIcon[variant]} size={28} />
        </div>

        <Typography type="h3" size="md" weight="bold" className="modal-title">
          {title}
        </Typography>

        {description && (
          <Typography type="p" size="sm" weight="regular" className="modal-description">
            {description}
          </Typography>
        )}

        {alert && (
          <div className="modal-alert">
            <div className="modal-alert-header">
              <Icon name="warning" size={16} />
              <Typography type="span" size="xs" weight="semibold">
                {alert.title}
              </Typography>
            </div>
            <Typography type="p" size="xs" weight="regular" className="modal-alert-body">
              {alert.description}
            </Typography>
          </div>
        )}

        {actions.length > 0 && (
          <div className="modal-actions">
            {actions.map((action, index) => (
              <Button
                key={`${action.label}-${index}`}
                variant={action.variant ?? (index === 0 ? 'secondary' : 'primary')}
                disabled={action.disabled}
                onClick={action.onClick}
                testId={action.testId}
                className="modal-action">
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
