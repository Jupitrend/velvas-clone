// SVG icons extracted from velvas.com
import React from 'react';

interface IconProps {
  className?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export function EmailIcon({ className, width = 20, height = 20, style }: IconProps) {
  return (
    <svg className={className} style={style} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m256 329l-63-55-181 155c6 6 15 10 25 10l438 0c10 0 19-4 25-10l-181-155z m244-246c-6-6-15-10-25-10l-438 0c-10 0-19 4-25 10l244 210z m-500 22l0 304 177-150z m335 154l177 150 0-304z" />
    </svg>
  );
}

export function PhoneIcon({ className, width = 20, height = 20, style }: IconProps) {
  return (
    <svg className={className} style={style} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m364 0l-216 0c-20 0-37 17-37 37l0 438c0 20 17 37 37 37l216 0c20 0 37-17 37-37l0-438c0-20-17-37-37-37z m-161 23l106 0c3 0 5 4 5 9 0 5-2 9-5 9l-106 0c-3 0-5-4-5-9 0-5 2-9 5-9z m53 452c-13 0-24-10-24-24 0-13 11-23 24-23 13 0 24 10 24 23 0 14-11 24-24 24z m117-81l-234 0 0-331 234 0z" />
    </svg>
  );
}

export function SearchIcon({ className, width = 20, height = 20, style }: IconProps) {
  return (
    <svg className={className} style={style} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m492 443l-121-121c27-35 43-79 43-126 0-114-93-207-207-207-114 0-207 93-207 207 0 114 93 207 207 207 47 0 91-16 126-43l121 121c7 7 16 10 25 10 9 0 18-3 25-10 14-14 14-38-12-38z m-285-98c-83 0-150-67-150-150 0-83 67-150 150-150 83 0 150 67 150 150 0 83-67 150-150 150z" />
    </svg>
  );
}

export function FacebookIcon({ className, width = 20, height = 20, style }: IconProps) {
  return (
    <svg className={className} style={style} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m188 99c0 13 0 71 0 71l-51 0 0 86 51 0 0 256 106 0 0-256 72 0c0 0 6-41 9-87-9 0-80 0-80 0 0 0 0-50 0-59 0-8 11-20 23-20 11 0 35 0 58 0 0-12 0-53 0-90-30 0-64 0-79 0-111 0-109 86-109 99z" />
    </svg>
  );
}

export function TwitterIcon({ className, width = 20, height = 20, style }: IconProps) {
  return (
    <svg className={className} style={style} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m512 97c-19 8-39 14-60 16 22-13 38-33 46-57-20 12-42 21-66 26-19-20-46-33-76-33-57 0-104 47-104 104 0 8 1 16 3 23-87-4-163-46-214-109-9 15-14 33-14 52 0 36 18 68 46 87-17 0-33-5-47-13v1c0 50 36 92 84 102-9 2-18 3-27 3-7 0-13 0-19-1 13 41 51 70 96 71-35 28-79 44-127 44-8 0-16 0-24-1 45 29 99 46 156 46 188 0 290-155 290-290 0-4 0-9 0-13 20-14 37-32 51-52z" />
    </svg>
  );
}

export function InstagramIcon({ className, width = 20, height = 20, style }: IconProps) {
  return (
    <svg className={className} style={style} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m256 0c-70 0-78 0-106 2-27 1-46 6-62 12-17 7-31 16-45 30-14 14-23 28-30 45-6 16-11 35-12 62-2 28-2 36-2 106 0 70 0 78 2 106 1 27 6 46 12 62 7 17 16 31 30 45 14 14 28 23 45 30 16 6 35 11 62 12 28 2 36 2 106 2 70 0 78 0 106-2 27-1 46-6 62-12 17-7 31-16 45-30 14-14 23-28 30-45 6-16 11-35 12-62 2-28 2-36 2-106 0-70 0-78-2-106-1-27-6-46-12-62-7-17-16-31-30-45-14-14-28-23-45-30-16-6-35-11-62-12-28-2-36-2-106-2z m0 46c68 0 76 0 103 2 25 1 38 5 47 9 12 5 20 10 29 19 9 9 14 17 19 29 4 9 8 22 9 47 2 27 2 35 2 103 0 68 0 76-2 103-1 25-5 38-9 47-5 12-10 20-19 29-9 9-17 14-29 19-9 4-22 8-47 9-27 2-35 2-103 2-68 0-76 0-103-2-25-1-38-5-47-9-12-5-20-10-29-19-9-9-14-17-19-29-4-9-8-22-9-47-2-27-2-35-2-103 0-68 0-76 2-103 1-25 5-38 9-47 5-12 10-20 19-29 9-9 17-14 29-19 9-4 22-8 47-9 27-2 35-2 103-2z m0 78c-73 0-132 59-132 132 0 73 59 132 132 132 73 0 132-59 132-132 0-73-59-132-132-132z m0 218c-47 0-86-39-86-86 0-47 39-86 86-86 47 0 86 39 86 86 0 47-39 86-86 86z m168-224c0 17-14 31-31 31-17 0-31-14-31-31 0-17 14-31 31-31 17 0 31 14 31 31z" />
    </svg>
  );
}

export function ArrowIcon({ className, width = 16, height = 16 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512">
      <path d="m256 298l174-167c5-4 12-4 16 0l31 30c4 5 4 12 0 16l-213 204c-2 2-5 3-8 3-3 0-6-1-8-3l-213-204c-4-4-4-11 0-16l31-30c4-4 12-4 16 0z" />
    </svg>
  );
}

export function ChevronLeftIcon({ className, width = 16, height = 16 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512">
      <path d="m341 128l-30-30c-5-5-12-5-17 0l-177 170c-4 5-4 12 0 17l177 170c5 4 12 4 17 0l30-30c5-5 5-12 0-17l-141-135 141-135c5-4 5-12 0-17z" />
    </svg>
  );
}

export function ChevronRightIcon({ className, width = 16, height = 16 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512">
      <path d="m171 384l30 30c5 5 12 5 17 0l177-170c4-5 4-12 0-17l-177-170c-5-4-12-4-17 0l-30 30c-5 5-5 12 0 17l141 135-141 135c-5 4-5 12 0 17z" />
    </svg>
  );
}

export function MenuIcon({ className, width = 24, height = 24 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512">
      <path d="m0 96l512 0 0-64-512 0z m0 192l512 0 0-64-512 0z m0 192l512 0 0-64-512 0z" />
    </svg>
  );
}

export function LocationIcon({ className, width = 20, height = 20, style }: IconProps) {
  return (
    <svg className={className} style={style} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m256 0c-106 0-192 86-192 192 0 132 172 304 180 312 7 7 17 8 24 0 8-8 180-180 180-312 0-106-86-192-192-192z m0 272c-44 0-80-36-80-80 0-44 36-80 80-80 44 0 80 36 80 80 0 44-36 80-80 80z" />
    </svg>
  );
}

export function WhatsappIcon({ className, width = 32, height = 32 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m256 0c-141 0-256 115-256 256 0 45 12 87 33 124l-33 132 135-35c36 19 77 30 121 30 141 0 256-115 256-256 0-141-115-256-256-256z m0 467c-41 0-79-11-112-30l-8-5-83 22 22-80-5-8c-21-34-33-74-33-116 0-116 95-211 211-211 116 0 211 95 211 211 0 116-95 211-211 211z m116-157c-6-3-37-18-43-20-6-2-10-3-14 3-4 6-16 20-20 24-4 4-7 5-13 2-6-3-26-10-50-31-18-16-31-36-34-42-4-6 0-9 3-12 3-3 6-7 9-11 3-4 4-6 6-10 2-4 1-8-1-11-2-3-14-34-19-47-5-12-10-11-14-11h-12c-4 0-10 2-16 8-5 6-20 20-20 48 0 28 21 56 24 59 3 4 41 63 100 88 14 6 25 10 33 12 14 4 27 3 37 2 11-2 37-15 42-30 5-14 5-27 4-30-2-3-6-5-12-8z" />
    </svg>
  );
}

// Nail/heart icon (used for service items - safiricon-icon56)
export function NailHeartIcon({ className, width = 28, height = 28, style }: IconProps) {
  return (
    <svg className={className} style={style} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m256 462c-5 0-11-2-15-6l-215-210c-34-34-34-90 0-124 34-34 90-34 124 0l106 106 106-106c34-34 90-34 124 0 34 34 34 90 0 124l-215 210c-4 4-10 6-15 6z" />
    </svg>
  );
}

// Star icon (safiricon-icon57 - used for Hizmetlerimiz section)
export function StarIcon({ className, width = 24, height = 24 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m256 39l63 129 143 21-104 100 24 143-126-67-126 67 24-143-104-100 143-21z" />
    </svg>
  );
}

// Comment icon (safiricon-icon31 - used for reviews section)
export function CommentIcon({ className, width = 24, height = 24 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m0 0l0 384 128 0 0 128 160-128 224 0 0-384z m448 320l-185 0-127 101 0-101-72 0 0-256 384 0z" />
    </svg>
  );
}

// Camera icon (safiricon-icon53 - gallery)
export function CameraIcon({ className, width = 24, height = 24 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m512 96l0 320c0 18-14 32-32 32l-448 0c-18 0-32-14-32-32l0-320c0-18 14-32 32-32l96 0 32-64 160 0 32 64 96 0c18 0 32 14 32 32z m-256 256c53 0 96-43 96-96 0-53-43-96-96-96-53 0-96 43-96 96 0 53 43 96 96 96z" />
    </svg>
  );
}

// Blog icon (safiricon-icon45)
export function BlogIcon({ className, width = 24, height = 24 }: IconProps) {
  return (
    <svg className={className} width={width} height={height} viewBox="0 0 512 512" fill="currentColor">
      <path d="m448 0l-384 0c-35 0-64 29-64 64l0 384c0 35 29 64 64 64l384 0c35 0 64-29 64-64l0-384c0-35-29-64-64-64z m-256 384l-128 0 0-64 128 0z m0-128l-128 0 0-64 128 0z m256 128l-192 0 0-64 192 0z m0-128l-192 0 0-64 192 0z m0-128l-320 0 0-64 320 0z" />
    </svg>
  );
}

// VelVas logo text component
export function VelVasLogo({ className }: { className?: string }) {
  return (
    <img
      src="/images/logo.svg"
      alt="Protez Tırnak ve Kalıcı Oje"
      className={className}
      width={173}
      height={50}
    />
  );
}
