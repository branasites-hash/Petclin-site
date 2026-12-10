import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Loader2, ShieldAlert, LogOut } from 'lucide-react';

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { session, isAdmin, adminChecking, loading, configured, signOut } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <div className="max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-card">
          <h2 className="text-lg font-bold text-gray-900">Supabase não configurado</h2>
          <p className="mt-2 text-sm text-gray-500">
            As variáveis de ambiente do Supabase não foram encontradas. O painel administrativo requer Supabase Auth para funcionar.
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />;
  }

  if (adminChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <div className="max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-card">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <h2 className="text-lg font-bold text-gray-900">Acesso não autorizado</h2>
          <p className="mt-2 text-sm text-gray-500">
            Esta conta não tem permissão para acessar o painel administrativo. Faça login com uma conta autorizada pela PetClin.
          </p>
          <button
            type="button"
            onClick={() => signOut()}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
          >
            <LogOut className="h-4 w-4" />
            Sair da conta
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
