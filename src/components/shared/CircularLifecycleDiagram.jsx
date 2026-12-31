import React from 'react';
import { RefreshCw, Repeat, Recycle, Wrench } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export function CircularLifecycleDiagram() {
  return (
    <div
      className="lifecycle-diagram"
      aria-label="Circular IT lifecycle: Repair, Redeploy, Recycle, Remarket"
    >
      <div className="lifecycle-diagram__ring">
        <svg viewBox="0 0 360 360" className="lifecycle-diagram__svg" aria-hidden="true">
          <defs>
            <marker
              id="arrowNavy"
              markerUnits="userSpaceOnUse"
              markerWidth="24"
              markerHeight="24"
              refX="10"
              refY="12"
              orient="auto"
            >
              <path d="M 2 2 L 20 12 L 2 22 L 7 12 Z" fill="#0A3042" />
            </marker>
            <marker
              id="arrowGreen"
              markerUnits="userSpaceOnUse"
              markerWidth="24"
              markerHeight="24"
              refX="10"
              refY="12"
              orient="auto"
            >
              <path d="M 2 2 L 20 12 L 2 22 L 7 12 Z" fill="#3E765D" />
            </marker>
          </defs>

          {/* Subtle outer guide ring */}
          <circle cx="180" cy="180" r="134" fill="none" stroke="#e4ebee" strokeWidth="2" strokeDasharray="4 6" />

          {/* 4 clean clockwise curved arcs with proportional arrowheads */}
          <path
            d="M 196 46 A 134 134 0 0 1 312 162"
            fill="none"
            stroke="#0A3042"
            strokeWidth="16"
            strokeLinecap="round"
            markerEnd="url(#arrowNavy)"
          />
          <path
            d="M 314 196 A 134 134 0 0 1 198 312"
            fill="none"
            stroke="#3E765D"
            strokeWidth="16"
            strokeLinecap="round"
            markerEnd="url(#arrowGreen)"
          />
          <path
            d="M 164 314 A 134 134 0 0 1 48 198"
            fill="none"
            stroke="#0A3042"
            strokeWidth="16"
            strokeLinecap="round"
            markerEnd="url(#arrowNavy)"
          />
          <path
            d="M 46 164 A 134 134 0 0 1 162 48"
            fill="none"
            stroke="#3E765D"
            strokeWidth="16"
            strokeLinecap="round"
            markerEnd="url(#arrowGreen)"
          />

          <circle cx="180" cy="180" r="96" fill="#ffffff" stroke="#d5e0e5" strokeWidth="3" />
        </svg>

        <div className="lifecycle-diagram__center">
          <strong>{siteConfig.companyShort}</strong>
          <span>REFURBISH</span>
        </div>

        <span className="lifecycle-step lifecycle-step--1">
          <span className="lifecycle-num">1</span>
          <Wrench size={13} /> REPAIR
        </span>
        <span className="lifecycle-step lifecycle-step--2">
          <span className="lifecycle-num">2</span>
          <Repeat size={13} /> REDEPLOY
        </span>
        <span className="lifecycle-step lifecycle-step--3">
          <span className="lifecycle-num">3</span>
          <Recycle size={13} /> RECYCLE
        </span>
        <span className="lifecycle-step lifecycle-step--4">
          <span className="lifecycle-num">4</span>
          <RefreshCw size={13} /> REMARKET
        </span>
      </div>

      {/* Clean 2x2 pill legend rendered below ring on compact mobile screens */}
      <div className="lifecycle-mobile-legend" aria-hidden="true">
        <span><b className="lifecycle-num">1</b> Repair</span>
        <span><b className="lifecycle-num">2</b> Redeploy</span>
        <span><b className="lifecycle-num">3</b> Recycle</span>
        <span><b className="lifecycle-num">4</b> Remarket</span>
      </div>
    </div>
  );
}
