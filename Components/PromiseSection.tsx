import { Award, CreditCard, Shield, Truck } from "lucide-react";

const PromiseSection = () => {
    const promises = [
      {
        icon: <Shield className="w-8 h-8" />,
        title: "Guaranteed Privacy",
        description: "Your personal information is secure and will never be shared"
      },
      {
        icon: <CreditCard className="w-8 h-8" />,
        title: "Secure Payments",
        description: "All transactions are encrypted and protected"
      },
      {
        icon: <Truck className="w-8 h-8" />,
        title: "Wide UK Reach",
        description: "We deliver to most areas across the UK"
      },
      {
        icon: <Award className="w-8 h-8" />,
        title: "Easy Shopping",
        description: "Simple and intuitive shopping experience"
      }
    ];
  
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Promise</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {promises.map((promise, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-orange-500">{promise.icon}</div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{promise.title}</h3>
                <p className="text-gray-600">{promise.description}</p>
              </div>
            ))}
          </div>
  
          {/* Trust Badges */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">Trusted by 1,000+ retailers</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="w-24 h-8 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs font-medium">Lightspeed</span>
              </div>
              <div className="w-24 h-8 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs font-medium">FeatureFlow</span>
              </div>
              <div className="w-24 h-8 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs font-medium">Squareda</span>
              </div>
              <div className="w-24 h-8 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs font-medium">GlobalBank</span>
              </div>
              <div className="w-24 h-8 bg-gray-300 rounded flex items-center justify-center">
                <span className="text-xs font-medium">GlobalBank</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default PromiseSection;