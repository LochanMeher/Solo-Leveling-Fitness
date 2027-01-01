import React, { useRef, useState } from 'react';
import {
  Archive,
  Download,
  RefreshCcw,
  Share2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { useGame } from '../context/GameContext';
import { playSystemClickSound, playTransitionSound, playWindowOpenSound } from '../utils/audio';

interface Props {
  onClose: () => void;
}

export const SettingsModal: React.FC<Props> = ({ onClose }) => {
  const {
    state,
    updateProfile,
    exportBackupJSON,
    importBackupJSON,
    loadSampleWeek,
    resetAllData,
    pushToast,
  } = useGame();

  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownloadBackup = () => {
    const json = exportBackupJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solo-leveling-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast({ title: 'Local backup exported', tone: 'blue' });
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importBackupJSON(String(reader.result || ''));
      if (!res.ok) {
        pushToast({ title: res.error || 'Import failed', tone: 'amber' });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleShareLink = async () => {
    const shareUrl = window.location.origin;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'SOLO LEVELING',
          text: 'Free offline anime RPG workout & gym tracker — zero subscription.',
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        pushToast({ title: 'App link copied', subtitle: 'Send it to friends to install', tone: 'blue' });
      }
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4">
      <div className="w-full sm:max-w-lg max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-2xl system-panel overflow-hidden animate-sheet-up">
        <div className="w-10 h-1 rounded-full bg-[#6e98e6]/30 mx-auto mt-2.5 sm:hidden" />

        <div className="flex items-center justify-between px-5 py-4 border-b border-[#6e98e6]/16">
          <div>
            <h2 className="font-[var(--font-heading)] text-xl font-bold text-white">Settings & Export</h2>
            <p className="text-xs text-[#8ea0c4]">100% free · Local storage · Offline PWA</p>
          </div>
          <button
            type="button"
            data-major-sound="true"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#8ea0c4] hover:text-white cursor-pointer"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Mobile Install & APK ZIP Package */}
          <section className="rounded-xl border border-[#2b9cff]/35 bg-[#0b1730] p-4 space-y-3">
            <div>
              <h3 className="text-sm font-bold text-white">Install & APK Build Package</h3>
              <p className="mt-0.5 text-xs text-[#9cb0d8] leading-relaxed">
                Install immediately on your phone as an offline app, or download the complete source & Capacitor Android project ZIP to compile an <strong className="text-white">.apk</strong> file for you and your friends.
              </p>
            </div>
            <div className="space-y-2">
              <PWAInstallButton />
              <a
                href="/solo-leveling-apk-project.zip"
                download="solo-leveling-apk-project.zip"
                className="w-full min-h-[46px] px-4 rounded-xl bg-[#8b5cf6] hover:bg-[#a78bfa] text-white text-sm font-bold flex items-center justify-center gap-2 transition"
              >
                <Archive className="w-4 h-4 shrink-0" />
                <span>Download APK Project (.zip)</span>
              </a>
              <button
                type="button"
                onClick={handleShareLink}
                className="w-full min-h-[42px] px-4 rounded-xl border border-[#6e98e6]/25 bg-white/5 text-xs font-semibold text-white flex items-center justify-center gap-2 hover:bg-white/10 transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Share App Link</span>
              </button>
            </div>
          </section>

          {/* Hunter Profile */}
          <section className="space-y-3">
            <h3 className="text-xs font-semibold text-[#8ea0c4]">Hunter Profile</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#8ea0c4] mb-1">Hunter Name</label>
                <input
                  type="text"
                  value={state.profile.name}
                  onChange={(e) => updateProfile({ name: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-[#6e98e6]/25 bg-[#091224] px-3 text-sm text-white focus:border-[#2b9cff] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[#8ea0c4] mb-1">Weight Unit</label>
                <div className="grid grid-cols-2 gap-1.5 bg-[#091224] p-1 rounded-xl border border-[#6e98e6]/20">
                  {(['kg', 'lb'] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => updateProfile({ unit: u })}
                      className={`min-h-[34px] rounded-lg text-xs font-bold uppercase cursor-pointer ${
                        state.profile.unit === u ? 'bg-[#2b9cff] text-[#040a16]' : 'text-[#8ea0c4]'
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#8ea0c4] mb-1">Daily Water Goal (L)</label>
                <input
                  type="number"
                  step="0.5"
                  min={1}
                  max={10}
                  value={state.profile.dailyWaterGoalL}
                  onChange={(e) => updateProfile({ dailyWaterGoalL: Math.max(1, Number(e.target.value) || 3) })}
                  className="w-full min-h-[42px] rounded-xl border border-[#6e98e6]/25 bg-[#091224] px-3 text-sm text-white num-tabular"
                />
              </div>
              <div>
                <label className="block text-xs text-[#8ea0c4] mb-1">Daily Run/Walk (km)</label>
                <input
                  type="number"
                  step="0.5"
                  min={1}
                  max={42}
                  value={state.profile.dailyStepGoal}
                  onChange={(e) => updateProfile({ dailyStepGoal: Math.max(1, Number(e.target.value) || 4) })}
                  className="w-full min-h-[42px] rounded-xl border border-[#6e98e6]/25 bg-[#091224] px-3 text-sm text-white num-tabular"
                />
              </div>
            </div>
          </section>

          {/* Audio Controls */}
          <section className="space-y-2.5 border-t border-[#6e98e6]/14 pt-4">
            <h3 className="text-xs font-semibold text-[#8ea0c4]">Transition Audio & Timers</h3>
            <div className="flex items-center justify-between py-1">
              <div>
                <div className="text-sm font-semibold text-white">System Audio</div>
                <div className="text-xs text-[#8ea0c4]">Uploaded sound on workouts, quests, clears & saves · custom click elsewhere</div>
              </div>
              <button
                type="button"
                onClick={() => updateProfile({ soundEnabled: !state.profile.soundEnabled })}
                className={`min-h-[40px] px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                  state.profile.soundEnabled
                    ? 'border-[#2b9cff]/50 bg-[#2b9cff]/18 text-white'
                    : 'border-[#6e98e6]/20 bg-[#0b1327] text-[#8ea0c4]'
                }`}
              >
                {state.profile.soundEnabled ? <Volume2 className="w-4 h-4 text-[#5bb7ff]" /> : <VolumeX className="w-4 h-4" />}
                <span>{state.profile.soundEnabled ? 'On' : 'Muted'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between py-1">
              <div className="text-sm font-medium text-[#cbd8f6]">Auto-start rest timer on check-off</div>
              <button
                type="button"
                onClick={() => updateProfile({ autoStartRestTimer: !state.profile.autoStartRestTimer })}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                  state.profile.autoStartRestTimer
                    ? 'border-[#2b9cff]/45 bg-[#2b9cff]/18 text-white'
                    : 'border-[#6e98e6]/20 text-[#8ea0c4]'
                }`}
              >
                {state.profile.autoStartRestTimer ? 'On' : 'Off'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                data-major-sound="true"
                onClick={() => playTransitionSound(true, { force: true })}
                className="min-h-[40px] px-4 rounded-xl border border-[#2b9cff]/35 bg-[#2b9cff]/12 text-xs font-semibold text-[#d8ecff] hover:bg-[#2b9cff]/22 cursor-pointer"
              >
                Test System Sound
              </button>
              <button
                type="button"
                data-major-sound="true"
                onClick={() => playSystemClickSound(true, { force: true })}
                className="min-h-[40px] px-4 rounded-xl border border-[#6e98e6]/25 bg-white/5 text-xs font-semibold text-[#d8ecff] hover:bg-white/10 cursor-pointer"
              >
                Test Click Sound
              </button>
              <button
                type="button"
                data-major-sound="true"
                onClick={() => playWindowOpenSound(true)}
                className="min-h-[40px] px-4 rounded-xl border border-[#8b5cf6]/35 bg-[#8b5cf6]/12 text-xs font-semibold text-[#e2d8ff] hover:bg-[#8b5cf6]/22 cursor-pointer"
              >
                Test Window Sound
              </button>
            </div>
          </section>

          {/* Local Storage Backup */}
          <section className="space-y-2.5 border-t border-[#6e98e6]/14 pt-4">
            <h3 className="text-xs font-semibold text-[#8ea0c4]">Local Data Backup</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="min-h-[42px] rounded-xl border border-[#6e98e6]/25 bg-white/5 text-xs font-semibold text-white flex items-center justify-center gap-1.5 hover:bg-white/10 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export Backup</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="min-h-[42px] rounded-xl border border-[#6e98e6]/25 bg-white/5 text-xs font-semibold text-white flex items-center justify-center gap-1.5 hover:bg-white/10 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Import Backup</span>
              </button>
              <input ref={fileRef} type="file" accept="application/json" onChange={handleFileImport} className="hidden" />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  loadSampleWeek();
                  onClose();
                }}
                className="min-h-[38px] px-3 rounded-lg border border-[#8b5cf6]/35 text-xs font-medium text-[#d8c9ff] hover:bg-[#8b5cf6]/15 cursor-pointer"
              >
                Load Sample Week
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="min-h-[38px] px-3 rounded-lg border border-rose-400/25 text-xs font-medium text-rose-300 hover:bg-rose-400/10 flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  <span>Reset All Data</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    resetAllData();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="min-h-[38px] px-3 rounded-lg bg-rose-500 text-xs font-bold text-white cursor-pointer"
                >
                  Confirm Full Reset
                </button>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
