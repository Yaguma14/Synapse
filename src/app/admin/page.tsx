"use client";
import dataAgents from '@/data/agents.json';
import dataUsers from '@/data/users.json';
import dataChats from '@/data/chats.json';
import { CardStats } from '@/components/admin/CardStats';
import { Bot, Users, MessageSquare, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const chartData = [
  { name: 'Lun', chats: 12 },
  { name: 'Mar', chats: 18 },
  { name: 'Mié', chats: 15 },
  { name: 'Jue', chats: 22 },
  { name: 'Vie', chats: 30 },
  { name: 'Sáb', chats: 10 },
  { name: 'Dom', chats: 8 },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <CardStats title="Usuarios" value={dataUsers.length} icon={<Users className="h-6 w-6" />} />
        <CardStats title="Agentes" value={dataAgents.length} icon={<Bot className="h-6 w-6" />} />
        <CardStats title="Chats" value={dataChats.length} icon={<MessageSquare className="h-6 w-6" />} />
        <CardStats title="Activos hoy" value={24} icon={<Activity className="h-6 w-6" />} />
      </div>
      <Card>
        <CardHeader>
          <div className="text-lg font-semibold text-ccbBlack">Actividad semanal</div>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ left: 0, right: 0 }}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C8102E" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#C8102E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#9CA3AF" tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="chats" stroke="#C8102E" fill="url(#grad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


