import { IoMdCheckmark } from "react-icons/io";
import WorkNonCtaBtn from './workNonCtaBtn';
import Button from './Button';
import { motion } from "framer-motion"

interface Service {
  id: string;
  title: string;
  description?: string;
  price?: string;
  pricePrefix?: string;
  availability?: string;
  buttonText: string;
  features?: string[];
  variant?: 'light' | 'dark';
}

interface ServicesProps {
  services: Service[];
}

export function Services({ services }: ServicesProps) {
  const lightCards = services.filter(s => s.variant === 'light');
  console.log(lightCards.length);
  const darkCards = services.filter(s => s.variant === 'dark');

  return (
    <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 w-full">
      {/* Left light cards */}
      <motion.div initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }} className="lg:col-span-2 xl:col-span-1 space-y-6">
        {lightCards[0] && <ServiceCard service={lightCards[0]} />}
      </motion.div>

      {/* Middle light cards */}
      <motion.div initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        viewport={{ once: true }} className="col-span-1">
        {lightCards[1] && <ServiceCard service={lightCards[1]} />}
      </motion.div>

      {/* Right dark cards */}
      <motion.div initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        viewport={{ once: true }} className="col-span-1 space-y-6">
        {darkCards.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </motion.div>
    </div>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const isDark = service.variant === 'dark';

  return (
    <div
      className={`rounded-3xl p-3 flex flex-col ${isDark
        ? 'bg-[#232825] text-white'
        : 'bg-white text-gray-900'
        }`}
    >
      {/* Top Section with Nested Box */}
      <div
        className={`rounded-2xl p-6 mb-8 ${isDark
          ? 'bg-[#363837]'
          : 'bg-[#efeeea]'
          }`}
      >
        {/* Availability Badge */}
        {service.availability && (
          <WorkNonCtaBtn data={service.availability} bgC='#fff' />
        )}

        {/* Title */}
        <h3 className={`text-3xl font-semibold my-2 ${isDark ? 'text-white' : 'text-gray-700'}`}>
          {service.title}
        </h3>

        {/* Description */}
        {service.description && (
          <p className={`text-xl my-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            {service.description}
          </p>
        )}

        {/* Price */}
        {service.price && (
          <div className="mb-6">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-medium text-gray-800">${service.price}</span>
              {service.pricePrefix && (
                <span className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {service.pricePrefix}
                </span>
              )}
            </div>
          </div>
        )}

        <>
          {
            isDark ?
              (
                <div>
                  <Button
                    data={service.buttonText}
                    normalBgColor='#4a4c4b'
                    normalTextColor='#fff'
                    hoverColor='#fff'
                    hoverTextColor='#616161'
                    link='abc'
                  />
                </div>
              )
              :
              (
                <div>
                  <Button
                    data={service.buttonText}
                    normalBgColor='#de103c'
                    normalTextColor='#fff'
                    hoverColor='#9B0B2A'
                    hoverTextColor='#fff'
                    link='abc'
                  />
                </div>
              )
          }
        </>
      </div>

      {/* Features List */}
      {service.features && service.features.length > 0 && (
        <div className="space-y-4">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className={`mt-1 shrink-0 ml-3 pb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <IoMdCheckmark className='font-bold bg-gray-800 text-white p-0.5 rounded-full' />
              </div>
              <span className={`text-base font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                {feature}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
