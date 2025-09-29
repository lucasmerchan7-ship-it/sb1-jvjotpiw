import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Activity, 
  Calendar, 
  TrendingUp, 
  Bell, 
  User, 
  Settings,
  Pill,
  BarChart3,
  Clock,
  Shield,
  Zap,
  ChevronRight,
  Plus,
  DollarSign,
  Users,
  Target,
  TrendingDown
} from 'lucide-react';

interface HealthMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
  icon: React.ComponentType<any>;
}

interface Medication {
  id: string;
  name: string;
  time: string;
  taken: boolean;
}

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('dashboard');

  const healthMetrics: HealthMetric[] = [
    {
      id: '1',
      label: 'Frequência Cardíaca',
      value: '72',
      unit: 'bpm',
      trend: 'stable',
      color: 'text-red-500',
      icon: Heart
    },
    {
      id: '2',
      label: 'Pressão Arterial',
      value: '120/80',
      unit: 'mmHg',
      trend: 'down',
      color: 'text-blue-500',
      icon: Activity
    },
    {
      id: '3',
      label: 'Glicose',
      value: '95',
      unit: 'mg/dL',
      trend: 'stable',
      color: 'text-green-500',
      icon: BarChart3
    },
    {
      id: '4',
      label: 'Peso',
      value: '68.5',
      unit: 'kg',
      trend: 'down',
      color: 'text-purple-500',
      icon: TrendingUp
    }
  ];

  const medications: Medication[] = [
    { id: '1', name: 'Vitamina D', time: '08:00', taken: true },
    { id: '2', name: 'Ômega 3', time: '12:00', taken: false },
    { id: '3', name: 'Magnésio', time: '20:00', taken: false }
  ];

  const upcomingAppointments = [
    { id: '1', doctor: 'Dr. Silva', specialty: 'Cardiologista', date: '15 Jan', time: '14:30' },
    { id: '2', doctor: 'Dra. Santos', specialty: 'Endocrinologista', date: '22 Jan', time: '09:00' }
  ];

  const saasMetrics = [
    {
      id: '1',
      label: 'Receita Recorrente Mensal',
      value: '125',
      unit: 'K R$',
      trend: 'up',
      change: '+12%',
      color: 'text-green-600',
      icon: DollarSign
    },
    {
      id: '2',
      label: 'Usuários Ativos',
      value: '2.4',
      unit: 'K',
      trend: 'up',
      change: '+8%',
      color: 'text-blue-600',
      icon: Users
    },
    {
      id: '3',
      label: 'Taxa de Churn',
      value: '2.1',
      unit: '%',
      trend: 'down',
      change: '-0.5%',
      color: 'text-red-600',
      icon: TrendingDown
    },
    {
      id: '4',
      label: 'NPS Score',
      value: '72',
      unit: '',
      trend: 'up',
      change: '+5',
      color: 'text-purple-600',
      icon: Target
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return '↗️';
      case 'down':
        return '↘️';
      default:
        return '➡️';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-red-500';
      case 'down':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                HealthTracker Pro
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">
                  {currentTime.toLocaleDateString('pt-BR')}
                </p>
                <p className="text-xs text-gray-500">
                  {currentTime.toLocaleTimeString('pt-BR')}
                </p>
              </div>
              <button className="relative p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard Executivo - HealthTracker Pro
          </h2>
          <p className="text-gray-600">
            Métricas de negócio e performance da plataforma
          </p>
        </div>

        {/* SaaS Metrics */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 text-indigo-600 mr-2" />
            Métricas de Negócio
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {saasMetrics.map((metric) => {
              const IconComponent = metric.icon;
              return (
                <div
                  key={metric.id}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${metric.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={`w-6 h-6 ${metric.color}`} />
                    </div>
                    <div className="text-right">
                      <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
                        metric.trend === 'up' ? 'bg-green-100 text-green-700' : 
                        metric.trend === 'down' && metric.label.includes('Churn') ? 'bg-green-100 text-green-700' :
                        metric.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-sm font-medium text-gray-600 mb-2">
                    {metric.label}
                  </h3>
                  <div className="flex items-baseline">
                    <span className="text-2xl font-bold text-gray-900">
                      {metric.unit === 'R$' || metric.unit === 'K R$' ? metric.unit + ' ' : ''}{metric.value}{metric.unit === '%' ? metric.unit : ''}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Heart className="w-5 h-5 text-red-500 mr-2" />
            Métricas de Saúde dos Usuários
          </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {healthMetrics.map((metric) => {
            const IconComponent = metric.icon;
            return (
              <div
                key={metric.id}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${metric.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-6 h-6 ${metric.color}`} />
                  </div>
                  <span className={`text-sm ${getTrendColor(metric.trend)}`}>
                    {getTrendIcon(metric.trend)}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-600 mb-1">
                  {metric.label}
                </h3>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-gray-900">
                    {metric.value}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">
                    {metric.unit}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Medications */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <Pill className="w-5 h-5 text-green-500 mr-2" />
                Medicamentos Hoje
              </h3>
              <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {medications.map((med) => (
                <div
                  key={med.id}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                    med.taken
                      ? 'bg-green-50 border-green-200 opacity-75'
                      : 'bg-gray-50 border-gray-200 hover:shadow-md hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-4 h-4 rounded-full border-2 mr-3 ${
                        med.taken
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {med.taken && <span className="block w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></span>}
                    </div>
                    <div>
                      <p className={`font-medium ${med.taken ? 'text-green-700' : 'text-gray-900'}`}>
                        {med.name}
                      </p>
                      <p className="text-sm text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {med.time}
                      </p>
                    </div>
                  </div>
                  {!med.taken && (
                    <button className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors duration-200">
                      Tomar
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <Calendar className="w-5 h-5 text-blue-500 mr-2" />
                Próximas Consultas
              </h3>
              <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200/50 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group"
                >
                  <div>
                    <h4 className="font-semibold text-gray-900">{appointment.doctor}</h4>
                    <p className="text-sm text-gray-600">{appointment.specialty}</p>
                    <p className="text-sm text-blue-600 mt-1">
                      {appointment.date} às {appointment.time}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors duration-200" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Health Insights */}
        <div className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
          <div className="flex items-center mb-4">
            <Zap className="w-6 h-6 mr-2" />
            <h3 className="text-xl font-semibold">Insights de Saúde</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">🎯 Meta da Semana</h4>
              <p className="text-purple-100">
                Sua pressão arterial está 15% melhor que na semana passada. Continue com os exercícios!
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">💡 Recomendação</h4>
              <p className="text-purple-100">
                Considere agendar um check-up preventivo. Faz 6 meses desde sua última consulta geral.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group text-center">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
            <p className="font-medium text-gray-900">Medir Pressão</p>
          </button>
          <button className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group text-center">
            <BarChart3 className="w-8 h-8 text-green-500 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
            <p className="font-medium text-gray-900">Glicose</p>
          </button>
          <button className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group text-center">
            <Activity className="w-8 h-8 text-blue-500 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
            <p className="font-medium text-gray-900">Exercícios</p>
          </button>
          <button className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group text-center">
            <Shield className="w-8 h-8 text-purple-500 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
            <p className="font-medium text-gray-900">Relatórios</p>
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;