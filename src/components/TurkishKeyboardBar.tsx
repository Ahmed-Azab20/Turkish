import React from 'react';

interface Props {
  onInsert: (char: string) => void;
}

const SPECIAL_CHARS = ['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü'];

export const TurkishKeyboardBar: React.FC<Props> = ({ onInsert }) => {
  return (
    <div className="tr-kb-bar" aria-label="لوحة الحروف التركية الخاصة">
      <span className="text-sm muted">حروف تركية:</span>
      {SPECIAL_CHARS.map((ch) => (
        <button
          key={ch}
          type="button"
          className="tr-kb-key"
          onClick={() => onInsert(ch)}
          title={`إدراج الحرف ${ch}`}
        >
          {ch}
        </button>
      ))}
    </div>
  );
};
