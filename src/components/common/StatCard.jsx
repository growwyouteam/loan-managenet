import { motion } from 'framer-motion'
import { Card, CardContent } from '../ui/Card'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ title, value, icon: Icon, trend, trendValue, color = 'blue' }) {
  const colors = {
    blue: { bg: 'bg-gradient-to-br from-blue-500 to-blue-600', shadow: 'shadow-blue-500/30' },
    green: { bg: 'bg-gradient-to-br from-green-500 to-green-600', shadow: 'shadow-green-500/30' },
    red: { bg: 'bg-gradient-to-br from-red-500 to-red-600', shadow: 'shadow-red-500/30' },
    yellow: { bg: 'bg-gradient-to-br from-yellow-500 to-yellow-600', shadow: 'shadow-yellow-500/30' },
    purple: { bg: 'bg-gradient-to-br from-purple-500 to-purple-600', shadow: 'shadow-purple-500/30' },
    orange: { bg: 'bg-gradient-to-br from-orange-500 to-orange-600', shadow: 'shadow-orange-500/30' },
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="p-4 md:p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                {title}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold mt-2 md:mt-3 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
                {value}
              </h3>
              {trend && (
                <div className="flex items-center mt-2 md:mt-3">
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs md:text-sm font-semibold ${
                    trend === 'up' 
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                  }`}>
                    {trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 md:h-4 md:w-4" />
                    ) : (
                      <TrendingDown className="h-3 w-3 md:h-4 md:w-4" />
                    )}
                    <span>{trendValue}</span>
                  </div>
                </div>
              )}
            </div>
            <motion.div 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className={`p-3 md:p-4 rounded-2xl ${colors[color].bg} ${colors[color].shadow} shadow-lg`}
            >
              <Icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
