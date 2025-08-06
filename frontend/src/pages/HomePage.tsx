import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Mountain, Ski, Users, Clock, Shield, Star } from 'lucide-react'

const HomePage = () => {
  const features = [
    {
      icon: Ski,
      title: 'Premium Equipment',
      description: 'Top-quality ski equipment for all skill levels'
    },
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Certified instructors for personalized learning'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Book your preferred time slot easily'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your safety and security are our priority'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-bg"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Experience the Mountains
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              Book your ski rental and ski school reservations with ease. 
              Professional equipment and expert instructors await you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/reservation"
                className="btn-primary text-lg px-8 py-3 inline-block"
              >
                Make Reservation
              </Link>
              <Link
                to="/admin/login"
                className="btn-secondary text-lg px-8 py-3 inline-block"
              >
                Admin Login
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Animated snowflakes */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-60"
              initial={{
                x: Math.random() * window.innerWidth,
                y: -10,
              }}
              animate={{
                y: window.innerHeight + 10,
                x: Math.random() * window.innerWidth,
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SkiReserve?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide the best ski experience with premium equipment and expert instructors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Hit the Slopes?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Book your ski rental or ski school reservation today and start your mountain adventure
            </p>
            <Link
              to="/reservation"
              className="btn-primary text-lg px-8 py-3 inline-block"
            >
              Book Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage 