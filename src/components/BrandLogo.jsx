import React from 'react';
import { siteConfig } from '../config/siteConfig';

/**
 * Editable brand logo driven completely by siteConfig.js.
 * Set siteConfig.logo.useImage = true and logo.imageSrc to drop in a custom image.
 */
export function BrandLogo({ compact = false, footer = false, onClick }) {
  const { logo, companyName, tagline } = siteConfig;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`brand-logo ${compact ? 'brand-logo--compact' : ''} ${footer ? 'brand-logo--footer' : ''}`}
      aria-label={`${companyName} — Home`}
    >
      {logo?.useImage && logo?.imageSrc ? (
        <img
          src={logo.imageSrc}
          alt={logo.alt || companyName}
          className="brand-logo__custom-img"
        />
      ) : (
        <svg
          className="brand-logo__mark"
          viewBox="0 0 64 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={footer ? 'rbGradTopF' : 'rbGradTop'} x1="6" y1="4" x2="52" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3E765D" />
              <stop offset="100%" stopColor="#589C7E" />
            </linearGradient>
            <linearGradient id={footer ? 'rbGradBotF' : 'rbGradBot'} x1="4" y1="10" x2="46" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#184863" />
              <stop offset="65%" stopColor="#0E384D" />
              <stop offset="100%" stopColor="#265F78" />
            </linearGradient>
          </defs>
          <path
            d="M12 4H34C46.5 4 54 11 54 20.5C54 29.5 46.8 35.5 36.2 35.5H28.5L12 18V4Z"
            fill={`url(#${footer ? 'rbGradTopF' : 'rbGradTop'})`}
          />
          <path
            d="M6 12C6 7.6 9.6 4 14 4H17.5L47.5 46.5C49.3 49.1 47.4 52.5 44.3 52.5H15C10 52.5 6 48.5 6 43.5V12Z"
            fill={`url(#${footer ? 'rbGradBotF' : 'rbGradBot'})`}
          />
          <path
            d="M14 4L41.5 44.5C43.2 47 41.4 50.5 38.3 50.5H29L6 16.5V12C6 7.6 9.6 4 14 4Z"
            fill="rgba(255,255,255,0.08)"
          />
          <path
            d="M27 17H33C36.8 17 39.2 18.9 39.2 21.8C39.2 24.4 37.3 26.2 34.2 26.6L27 17Z"
            fill={footer ? '#04151E' : '#0A3042'}
            opacity="0.22"
          />
        </svg>
      )}
      <span className="brand-logo__text">
        <span className="brand-logo__name">{companyName}</span>
        <span className="brand-logo__tagline">{tagline}</span>
      </span>
    </button>
  );
}
