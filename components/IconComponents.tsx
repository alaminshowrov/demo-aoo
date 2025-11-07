
import React from 'react';

export const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export const MugIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 18.5V11a3 3 0 013-3h1a2 2 0 012 2v8a2 2 0 01-2 2h-1a3 3 0 01-3-3.5zM7 8h2m-2 4h2m-2 4h2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h.01M5 12h.01M5 16h.01" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h8a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
  </svg>
);

export const BillboardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13V7m0 13h6m-6 0l5.447-2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 0h6m0 0V4m0 3L9 4" />
    </svg>
);

export const TshirtIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 20h16v-8a4 4 0 00-4-4H8a4 4 0 00-4 4v8zm0 0l-2-2m2 2l2-2m12-10V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v4m6 0v2m-6-2v2" />
    </svg>
);

export const WandIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4zm0 0H4m8 0v8m-4-4h4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3l-1 1 1-1zm14 14l1 1-1-1zm-1-1l1-1-1 1zm-1-1l1-1-1 1z" />
    </svg>
);
