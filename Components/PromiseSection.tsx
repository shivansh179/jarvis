import { Award, CreditCard, Shield, Truck } from "lucide-react";

const PromiseSection = () => {
    const promises = [
      {
        icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Guaranteed Privacy",
        description: "Your personal information is secure and will never be shared"
      },
      {
        icon: <CreditCard className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Secure Payments",
        description: "All transactions are encrypted and protected"
      },
      {
        icon: <Truck className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Pan India Delivery",
        description: "We deliver across all major cities in India"
      },
      {
        icon: <Award className="w-6 h-6 sm:w-8 sm:h-8" />,
        title: "Easy Shopping",
        description: "Simple and intuitive shopping experience"
      }
    ];
  
    return (
      <section className="py-8 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8 sm:mb-12">Our Promise</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {promises.map((promise, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-orange-500">{promise.icon}</div>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{promise.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base">{promise.description}</p>
              </div>
            ))}
          </div>
  
          {/* Trust Badges */}
          <div className="mt-12 sm:mt-16 text-center">
            <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">Trusted by 1,000+ retailers</p>
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 opacity-60">
              {['Lightspeed', 'FeatureFlow', 'Squareda', 'GlobalBank', 'TechFlow'].map((brand, index) => (
                <div key={index} className="w-20 sm:w-24 h-6 sm:h-8 bg-gray-300 rounded flex items-center justify-center">
                  <span className="text-xs font-medium">{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default PromiseSection;