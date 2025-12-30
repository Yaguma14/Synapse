"use client";
import { useEffect, useState } from 'react';
import { CardStats } from '@/components/admin/CardStats';
import { Bot, Users, MessageSquare, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { adminAPI } from '@/services/adminAPI';

type Stats = {
  totalUsers: number;
  totalAgents: number;
  totalChats: number;
  activeToday: number;
};

type WeekData = {
  name: string;
  chats: number;
}[];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalAgents: 0,
    totalChats: 0,
    activeToday: 0,
  });
  const [weekData, setWeekData] = useState<WeekData>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const statsResponse = await adminAPI.getStats();

      if (statsResponse.success) {
        // Las estadísticas ahora incluyen weeklyActivity
        const { totalUsers, totalAgents, totalChats, activeToday, weeklyActivity } = statsResponse.data;
        
        setStats({
          totalUsers,
          totalAgents,
          totalChats,
          activeToday,
        });

        // Si weeklyActivity existe, usarlo
        if (weeklyActivity && weeklyActivity.length > 0) {
          setWeekData(weeklyActivity);
        }
      }
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-brand border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <CardStats
          title="Usuarios"
          value={stats.totalUsers}
          icon={<Users className="h-6 w-6" />}
        />
        <CardStats
          title="Agentes"
          value={stats.totalAgents}
          icon={<Bot className="h-6 w-6" />}
        />
        <CardStats
          title="Chats"
          value={stats.totalChats}
          icon={<MessageSquare className="h-6 w-6" />}
        />
        <CardStats
          title="Activos hoy"
          value={stats.activeToday}
          icon={<Activity className="h-6 w-6" />}
        />
      </div>
      <Card>
        <CardHeader>
          <div className="text-lg font-semibold text-ccbBlack">Actividad semanal</div>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            {weekData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weekData} margin={{ left: 0, right: 0 }}>
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C8102E" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#C8102E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#9CA3AF" tickLine={false} axisLine={false} />
                  <YAxis stroke="#9CA3AF" tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="chats"
                    stroke="#C8102E"
                    fill="url(#grad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-gray-500">
                No hay datos de actividad
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
