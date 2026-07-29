import React, { useState, useEffect, useMemo, memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, Users, DollarSign, BarChart3, Activity, ArrowUpRight, ArrowDownRight, Wifi, Monitor, Smartphone, Tablet, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/MemoryAuthContext';
import ParticleBackground from '@/components/ParticleBackground';
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';

// Memoized device data for better performance
const deviceData = [
  { name: 'Desktop', value: 60, icon: Monitor },
  { name: 'Mobile', value: 35, icon: Smartphone },
  { name: 'Tablet', value: 5, icon: Tablet },
];

// Optimized static data
const staticDashboardData = {
  stats: {
    totalClients: 147,
    totalRevenue: 89432,
    totalPageviews: 284573,
    conversionRate: 3.2
  },
  revenueData: [
    { date: '01/01', revenue: 2400, users: 240 },
    { date: '01/02', revenue: 1398, users: 221 },
    { date: '01/03', revenue: 9800, users: 229 },
    { date: '01/04', revenue: 3908, users: 200 },
    { date: '01/05', revenue: 4800, users: 218 },
    { date: '01/06', revenue: 3800, users: 250 },
    { date: '01/07', revenue: 4300, users: 210 }
  ],
  trafficSources: [
    { name: 'Organic', value: 45, color: '#6366f1' },
    { name: 'Social', value: 25, color: '#0ea5e9' },
    { name: 'Direct', value: 20, color: '#059669' },
    { name: 'Email', value: 10, color: '#d97706' }
  ],
  realTimeData: [
    { time: '12:00', visitors: 145 },
    { time: '12:05', visitors: 152 },
    { time: '12:10', visitors: 148 },
    { time: '12:15', visitors: 167 },
    { time: '12:20', visitors: 158 },
    { time: '12:25', visitors: 173 }
  ]
};

// Memoized metric card component for better performance
const MetricCard = memo(({ metric, index, shouldReduceMotion }) => (
  <motion.div
    initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
    animate={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
    transition={{ duration: 0.2, delay: index * 0.02 }}
    className="glass-strong rounded-lg lg:rounded-xl p-3 sm:p-4 lg:p-6 will-change-transform"
  >
    <div className="flex items-center justify-between mb-2">
      <div className="p-1.5 sm:p-2 rounded-md bg-muted/30 backdrop-blur-sm">
        <metric.icon className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-foreground/70" />
      </div>
      <div className={`text-xs flex items-center gap-1 ${
        metric.positive ? 'text-emerald-400' : 'text-rose-400'
      }`}>
        {metric.positive ? (
          <ArrowUpRight className="w-3 h-3" />
        ) : (
          <ArrowDownRight className="w-3 h-3" />
        )}
        <span className="hidden sm:inline">{metric.change}</span>
      </div>
    </div>
    <div className="text-xs sm:text-sm text-muted-foreground mb-1">{metric.label}</div>
    <div className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground">{metric.value}</div>
  </motion.div>
));

// Memoized chart components for performance
const RevenueChart = memo(({ data, shouldReduceMotion }) => (
  <div className="w-full h-[180px] sm:h-[220px] lg:h-[250px]">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
        <XAxis 
          dataKey="date" 
          stroke="#9ca3af" 
          fontSize={10}
          tick={{ fontSize: 10 }}
          tickMargin={5}
        />
        <YAxis 
          stroke="#9ca3af" 
          fontSize={10}
          tick={{ fontSize: 10 }}
          tickMargin={5}
          width={35}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1f2937',
            border: '1px solid #374151',
            borderRadius: '6px',
            color: '#f9fafb',
            fontSize: '11px',
            padding: '6px'
          }}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#6366f1"
          fill="url(#colorRevenue)"
          strokeWidth={2}
          isAnimationActive={false}
          animationDuration={0}
        />
        <defs>
          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
          </linearGradient>
        </defs>
      </AreaChart>
    </ResponsiveContainer>
  </div>
));

const TrafficChart = memo(({ data, shouldReduceMotion }) => (
  <div className="flex flex-col sm:flex-row items-center gap-4">
    <div className="w-full max-w-[200px] h-[160px] sm:h-[180px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={35}
            outerRadius={65}
            paddingAngle={3}
            dataKey="value"
            isAnimationActive={false}
            animationDuration={0}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '6px',
              color: '#f9fafb',
              fontSize: '11px',
              padding: '6px'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div className="flex-1 w-full space-y-2">
      {data.map((source, index) => (
        <div key={index} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full flex-shrink-0" 
              style={{ backgroundColor: source.color }}
            />
            <span className="text-xs sm:text-sm">{source.name}</span>
          </div>
          <span className="text-xs sm:text-sm font-medium">{source.value}%</span>
        </div>
      ))}
    </div>
  </div>
));

const DeviceBreakdown = memo(({ shouldReduceMotion }) => (
  <div className="space-y-3">
    {deviceData.map((device, index) => (
      <div key={index} className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <device.icon className="w-3 h-3 text-muted-foreground flex-shrink-0" />
            <span className="text-xs sm:text-sm">{device.name}</span>
          </div>
          <span className="text-xs sm:text-sm font-medium">{device.value}%</span>
        </div>
        <div className="w-full bg-muted/30 rounded-full h-1.5 overflow-hidden">
          <div
            style={{ width: `${device.value}%` }}
            className="bg-gradient-to-r from-indigo-500 to-blue-500 h-1.5 rounded-full transition-all duration-300"
          />
        </div>
      </div>
    ))}
  </div>
));

export default function Dashboard() {
  const { user } = useAuth();
  const shouldReduceMotion = useReducedMotion();
  const { measureFunction } = usePerformanceMonitor('Dashboard');
  const [data] = useState(staticDashboardData);

  // Memoize metrics for better performance
  const metrics = useMemo(() => [
    { 
      icon: Users, 
      label: 'Clients', 
      value: data.stats.totalClients.toString(), 
      change: '+12.5%', 
      positive: true 
    },
    { 
      icon: DollarSign, 
      label: 'Revenue', 
      value: `$${(data.stats.totalRevenue/1000).toFixed(0)}k`, 
      change: '+8.2%', 
      positive: true 
    },
    { 
      icon: BarChart3, 
      label: 'Views', 
      value: `${(data.stats.totalPageviews/1000).toFixed(0)}k`, 
      change: '+15.3%', 
      positive: true 
    },
    { 
      icon: TrendingUp, 
      label: 'Conv. Rate', 
      value: `${data.stats.conversionRate}%`, 
      change: '-2.1%', 
      positive: false 
    },
  ], [data.stats]);

  const quickStats = useMemo(() => [
    { label: 'Avg. Session', value: '3m 24s' },
    { label: 'Bounce Rate', value: '32.4%' },
    { label: 'New vs Return', value: '68/32%' },
    { label: 'Conversions', value: '2,847' },
  ], []);

  // Simplified animation variants for better performance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.2,
        staggerChildren: 0.02
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.2 }
    }
  };

  return (
    <div className="min-h-screen relative p-3 sm:p-4 lg:p-6 overflow-x-hidden bg-background">
      <motion.div 
        className="max-w-7xl mx-auto relative z-10 space-y-4 sm:space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="mb-4 sm:mb-6 text-center"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 text-gradient">Flow Analytics</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Real-time insights into your agency's performance</p>
        </motion.div>

        {/* Key Metrics - Mobile Optimized */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6"
        >
          {metrics.map((metric, index) => (
            <MetricCard 
              key={index} 
              metric={metric} 
              index={index} 
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </motion.div>

        {/* Charts Grid - Mobile Stack */}
        <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
          {/* Revenue Chart */}
          <motion.div
            variants={itemVariants}
            className="glass-strong rounded-lg lg:rounded-xl p-3 sm:p-4 lg:p-6 will-change-transform"
          >
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold mb-2 sm:mb-3 flex items-center gap-2">
              <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
              <span className="text-xs sm:text-sm lg:text-base">Revenue Trend</span>
            </h3>
            <RevenueChart data={data.revenueData} shouldReduceMotion={shouldReduceMotion} />
          </motion.div>

          {/* Traffic Sources */}
          <motion.div
            variants={itemVariants}
            className="glass-strong rounded-lg lg:rounded-xl p-3 sm:p-4 lg:p-6 will-change-transform"
          >
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold mb-2 sm:mb-3 flex items-center gap-2">
              <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
              <span className="text-xs sm:text-sm lg:text-base">Traffic Sources</span>
            </h3>
            <TrafficChart data={data.trafficSources} shouldReduceMotion={shouldReduceMotion} />
          </motion.div>
        </div>

        {/* Secondary Charts */}
        <div className="space-y-4 sm:space-y-6">
          {/* Real-time Visitors */}
          <motion.div
            variants={itemVariants}
            className="glass-strong rounded-lg lg:rounded-xl p-3 sm:p-4 lg:p-6 will-change-transform"
          >
            <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 flex items-center gap-2">
              <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
              <span className="text-xs sm:text-sm">Real-time Visitors</span>
              <Wifi className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-green-400 ml-auto" />
            </h3>
            <div className="w-full h-[140px] sm:h-[160px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.realTimeData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#9ca3af" 
                    fontSize={9}
                    tick={{ fontSize: 9 }}
                    tickMargin={5}
                  />
                  <YAxis 
                    stroke="#9ca3af" 
                    fontSize={9}
                    tick={{ fontSize: 9 }}
                    tickMargin={5}
                    width={30}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '6px',
                      color: '#f9fafb',
                      fontSize: '10px',
                      padding: '6px'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="visitors"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 2 }}
                    isAnimationActive={false}
                    animationDuration={0}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Device & Stats Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Device Breakdown */}
            <motion.div
              variants={itemVariants}
              className="glass-strong rounded-lg lg:rounded-xl p-3 sm:p-4 lg:p-6 will-change-transform"
            >
              <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 flex items-center gap-2">
                <Monitor className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                <span className="text-xs sm:text-sm">Device Types</span>
              </h3>
              <DeviceBreakdown shouldReduceMotion={shouldReduceMotion} />
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              variants={itemVariants}
              className="glass-strong rounded-lg lg:rounded-xl p-3 sm:p-4 lg:p-6 will-change-transform"
            >
              <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 flex items-center gap-2">
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                <span className="text-xs sm:text-sm">Quick Stats</span>
              </h3>
              <div className="space-y-3">
                {quickStats.map((stat, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">{stat.label}</span>
                    <span className="text-xs sm:text-sm font-medium">{stat.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
              <motion.div 
                className="h-32 glass rounded-lg p-4 will-change-transform"
                variants={itemVariants}
                transition={{ duration: 0.3, delay: 0.6 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Analytics Overview</span>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                  </div>
                </div>
                <div className="flex items-end gap-1 h-16">
                  {[40, 60, 30, 80, 50, 90, 70, 85, 65, 95, 75, 60].map((height, i) => (
                    <div 
                      key={i} 
                      className="flex-1 rounded-sm opacity-80 relative overflow-hidden transition-all duration-300" 
                      style={{ height: `${height}%` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/40 to-primary/20"></div>
                    </div>
                  ))}
                </div>
              </motion.div>
      </motion.div>
    </div>
  );
}