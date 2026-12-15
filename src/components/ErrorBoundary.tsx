import { Component, type ErrorInfo, type ReactNode } from 'react';
import { exportBackupJson } from '../data/local/db';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
  backupStatus: string | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null, backupStatus: null };

  static getDerivedStateFromError(error: Error): State {
    return { error, backupStatus: null };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Chess Lab crashed:', error, info.componentStack);
  }

  private handleExportBackup = async () => {
    try {
      const json = await exportBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chess-lab-recovery-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.setState({ backupStatus: 'Backup downloaded.' });
    } catch (err) {
      this.setState({
        backupStatus: err instanceof Error ? `Backup failed: ${err.message}` : 'Backup failed.',
      });
    }
  };

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-6 text-zinc-100">
        <div className="w-full max-w-md space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
          <div className="space-y-1">
            <h1 className="text-lg font-bold text-zinc-100">Something went wrong</h1>
            <p className="text-sm text-zinc-400">
              Chess Lab hit an unexpected error. Your progress is still stored locally in your
              browser.
            </p>
          </div>
          <pre className="max-h-32 overflow-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs text-rose-300">
            {this.state.error.message || 'Unknown error'}
          </pre>
          {this.state.backupStatus && (
            <p className="text-xs text-emerald-400">{this.state.backupStatus}</p>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flex-1 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              Reload
            </button>
            <button
              type="button"
              onClick={() => void this.handleExportBackup()}
              className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-zinc-800"
            >
              Export Backup
            </button>
          </div>
        </div>
      </div>
    );
  }
}
