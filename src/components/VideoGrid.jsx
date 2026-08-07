import React from 'react';
import ust from '../assets/ust.jpg';

const videos = [
  {
    id: 1,
    thumbnail: '', // Isi URL/path gambar thumbnail di sini
    duration: '10:25',
    avatar: '', // Isi URL/path foto profil channel di sini
    title: 'Ini dia Caranya ngedit video!',
    channel: 'Asep sedih',
    views: '10 rb x ditonton',
    uploadedAt: '4 hari yang lalu'
  },
  {
    id: 2,
    thumbnail: '',
    duration: '15:40',
    avatar: {ust},
    title: 'ini dia Hukumnya Suudzon!',
    channel: 'Ust lahadalia lc.MA',
    views: '10 jt x ditonton',
    uploadedAt: '1 menit yang lalu'
  }
];

export default function VideoGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-1 mt-8">
      {videos.map((v) => (
        <div key={v.id} className="flex flex-col gap-1 group cursor-pointer mb-10 border border-neutral-800 p-1">
          <div className="relative aspect-video w-full bg-neutral-800 rounded-none overflow-hidden">
            {v.thumbnail ? (
              <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-neutral-800" />
            )}
            <span className="absolute bottom-0 right-0 bg-black text-white text-[9px] px-4 py-2 font-mono">
              {v.duration}
            </span>
          </div>

          <div className="flex gap-1 mt-2">
            {v.avatar ? (
              <img src={v.avatar} alt={v.channel} className="w-12 h-5 bg-neutral-800 shrink-0 object-cover" />
            ) : (
              <div className="w-12 h-5 bg-neutral-800 shrink-0"></div>
            )}

            <div className="flex flex-col gap-1 w-full">
              <h3 className="text-xs font-semibold text-white line-clamp-2 leading-tight">
                {v.title || 'Judul Video'}
              </h3>
              <p className="text-[10px] text-neutral-400 mt-1">
                {v.channel || 'Nama Channel'}
              </p>
              <div className="flex items-center gap-1 text-[9px] text-neutral-500">
                <span>{v.views || '0 views'}</span>
                <span>•</span>
                <span>{v.uploadedAt || 'Baru saja'}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}