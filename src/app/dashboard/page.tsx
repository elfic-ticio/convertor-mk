import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { getUserConversions } from '@/app/actions';
import HistoryTable from '@/components/HistoryTable';
import { FileText, TrendingUp, Clock } from 'lucide-react';

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/auth/signin');
  }

  const conversions = await getUserConversions();

  const stats = {
    totalConversions: conversions.length,
    pdfCount: conversions.filter(c => c.fileType === 'pdf').length,
    wordCount: conversions.filter(c => c.fileType === 'word').length,
    excelCount: conversions.filter(c => c.fileType === 'excel').length,
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-white/60">Welcome back, {session.user.name || session.user.email}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="glass rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/20">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.totalConversions}</p>
              <p className="text-sm text-white/60">Total Conversions</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-green-500/20">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {stats.pdfCount + stats.wordCount + stats.excelCount}
              </p>
              <p className="text-sm text-white/60">This Month</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-purple-500/20">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {conversions.length > 0 
                  ? new Date(conversions[0].createdAt).toLocaleDateString() 
                  : '-'}
              </p>
              <p className="text-sm text-white/60">Last Conversion</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-white mb-4">Conversion History</h2>
        <HistoryTable conversions={conversions} />
      </div>
    </div>
  );
}