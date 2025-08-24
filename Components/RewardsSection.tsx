import { Star } from "lucide-react";

const RewardsSection = () => {
    return (
      <section className="py-8 sm:py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
            <Star className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Share the Excellence, Earn Rewards</h2>
          <p className="text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base">
            Love our carefully curated products? Share the quality with your network and receive valuable rewards!
          </p>
          
          <button className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition-colors">
            Refer a Friend
          </button>
        </div>
      </section>
    );
  };

  export default RewardsSection;