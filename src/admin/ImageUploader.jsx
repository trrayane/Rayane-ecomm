import { useRef, useState } from 'react';
import { uploadFile, assetUrl } from '../lib/api/client.js';
import { Icon } from '../components/Icon.jsx';

export function ImageUploader({ images = [], onChange, max = 5 }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFiles(files) {
    setError('');
    const list = Array.from(files);
    if (images.length + list.length > max) {
      setError(`Maximum ${max} images par produit`);
      return;
    }
    setUploading(true);
    try {
      const uploaded = [];
      for (const file of list) {
        const url = await uploadFile(file);
        uploaded.push(url);
      }
      onChange([...images, ...uploaded]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function remove(i) {
    onChange(images.filter((_, idx) => idx !== i));
  }

  function move(i, dir) {
    const next = [...images];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }

  return (
    <div>
      <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>
        Photos du produit
        <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--fg-dim)', fontWeight: 400 }}>
          {images.length}/{max} — la première est utilisée comme image principale
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 10 }}>
        {images.map((url, i) => (
          <div
            key={url}
            style={{
              position: 'relative',
              aspectRatio: '1 / 1',
              borderRadius: 8,
              overflow: 'hidden',
              border: i === 0 ? '2px solid var(--accent)' : '1px solid var(--line)',
              background: 'var(--surface-2)',
            }}
          >
            <img
              src={assetUrl(url)}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {i === 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  left: 6,
                  fontSize: 9,
                  padding: '2px 6px',
                  background: 'var(--accent)',
                  color: 'var(--accent-fg)',
                  borderRadius: 4,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Principale
              </span>
            )}

            <button
              type="button"
              onClick={() => remove(i)}
              title="Supprimer"
              style={{
                position: 'absolute',
                top: 4,
                right: 4,
                width: 22,
                height: 22,
                background: 'rgba(0,0,0,0.7)',
                color: '#fff',
                border: 'none',
                borderRadius: '50%',
                cursor: 'pointer',
                fontSize: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
              }}
            >
              ✕
            </button>

            {images.length > 1 && (
              <div style={{ position: 'absolute', bottom: 4, left: 4, right: 4, display: 'flex', gap: 4, justifyContent: 'space-between' }}>
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                  title="Décaler à gauche"
                  style={arrowBtn(i === 0)}
                >
                  ←
                </button>
                <button
                  type="button"
                  disabled={i === images.length - 1}
                  onClick={() => move(i, 1)}
                  title="Décaler à droite"
                  style={arrowBtn(i === images.length - 1)}
                >
                  →
                </button>
              </div>
            )}
          </div>
        ))}

        {images.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            style={{
              aspectRatio: '1 / 1',
              border: '2px dashed var(--line-strong)',
              borderRadius: 8,
              background: 'var(--surface)',
              color: 'var(--fg-mute)',
              cursor: uploading ? 'wait' : 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 500,
              padding: 8,
              transition: 'border-color .15s, color .15s, background .15s',
            }}
            onMouseEnter={(e) => {
              if (!uploading) {
                e.currentTarget.style.borderColor = 'var(--accent)';
                e.currentTarget.style.color = 'var(--accent)';
              }
            }}
            onMouseLeave={(e) => {
              if (!uploading) {
                e.currentTarget.style.borderColor = 'var(--line-strong)';
                e.currentTarget.style.color = 'var(--fg-mute)';
              }
            }}
          >
            {uploading ? (
              <>
                <Icon name="sparkle" size={20} />
                Upload...
              </>
            ) : (
              <>
                <Icon name="plus" size={20} />
                Ajouter
              </>
            )}
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
        style={{ display: 'none' }}
      />

      {error && (
        <div style={{ marginTop: 8, padding: '8px 12px', background: 'rgba(255,80,80,0.08)', border: '1px solid rgba(255,80,80,0.3)', color: 'salmon', fontSize: 12, borderRadius: 6 }}>
          {error}
        </div>
      )}

      <div style={{ marginTop: 8, fontSize: 11, color: 'var(--fg-dim)' }}>
        JPG, PNG, WebP, GIF, AVIF · max 5 MB par image
      </div>
    </div>
  );
}

function arrowBtn(disabled) {
  return {
    background: 'rgba(0,0,0,0.7)',
    color: disabled ? 'rgba(255,255,255,0.3)' : '#fff',
    border: 'none',
    width: 26,
    height: 22,
    borderRadius: 4,
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: 12,
    fontWeight: 700,
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };
}
