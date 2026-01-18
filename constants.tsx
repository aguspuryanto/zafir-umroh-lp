
import React from 'react';
import { UmrohPackage } from './types';

export const UMROH_PACKAGES: UmrohPackage[] = [
  {
    id: 'reguler-9-12',
    title: 'Paket Umroh Reguler',
    duration: '9 & 12 Hari',
    description: 'Pilihan fleksibel untuk kenyamanan ibadah Anda dengan durasi yang pas.',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=800',
    features: ['Hotel Dekat Masjid', 'Bus AC Exclusive', 'Makan 3x Sehari', 'Handling & Muthawwif'],
    tag: 'Terpopuler'
  },
  {
    id: 'awal-ramadhan-12',
    title: 'Paket Awal Ramadhan',
    duration: '12 Hari',
    description: 'Rasakan kekhusyukan awal bulan suci di tanah suci dengan suasana yang tenang.',
    image: 'https://images.unsplash.com/photo-1564769662533-4f00a87b4056?auto=format&fit=crop&q=80&w=800',
    features: ['Shalat Tarawih di Masjidil Haram', 'Buka Puasa Bersama', 'Program Ibadah Intensif'],
    tag: 'Spesial Ramadhan'
  },
  {
    id: 'akhir-ramadhan-16',
    title: 'Paket Akhir Ramadhan',
    duration: '16 Hari',
    description: 'Raih pahala Lailatul Qadar dan Idul Fitri di Baitullah. Pengalaman tak terlupakan.',
    image: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=800',
    features: ['Itikaf di Masjidil Haram', 'Idul Fitri di Mekkah', 'Full Board Service'],
    tag: 'High Demand'
  },
  {
    id: 'syawal-16',
    title: 'Paket Umroh Syawal',
    duration: '16 Hari',
    description: 'Silaturahmi di tanah suci pasca Ramadhan dengan durasi yang panjang untuk explore.',
    image: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&q=80&w=800',
    features: ['City Tour Madinah & Mekkah', 'Kunjungan Jabal Rahmah', 'Handling Profesional']
  },
  {
    id: 'plus-turki-15',
    title: 'Paket Umroh Plus Turki',
    duration: '15 Hari',
    description: 'Sempurnakan ibadah dengan tadabbur alam dan sejarah kejayaan Islam di Turki.',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=800',
    features: ['City Tour Istanbul', 'Bursa & Cappadocia', 'Hotel Bintang 5 Turki'],
    tag: 'Best Value'
  }
];

export const COMPANY_INFO = {
  name: 'Zafir Umroh',
  license: '3001240007723003',
  address: 'Ruko, Jl. Delta Sari Indah No.7 blok AP, Koreksari, Kureksari, Kec. Waru, Kabupaten Sidoarjo, Jawa Timur 61256',
  whatsapp: '0811-3392-244',
  instagram: 'umroh.zafir.id',
  igFollowers: '291 rb+',
  cities: ['Surabaya (SBY)', 'Jakarta (JKT)']
};
