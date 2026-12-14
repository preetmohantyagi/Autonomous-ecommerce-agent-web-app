import { MessageCircle, BrainCircuit, ShoppingCart } from "lucide-react";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Tell us what you need",
      description:
        "Describe the product you're looking for, your budget, and your preferences in natural language.",
    },
    {
      number: "02",
      icon: BrainCircuit,
      title: "Let AI find your match",
      description:
        "ShopPilot understands your requirements and searches for relevant products that match your needs.",
    },
    {
      number: "03",
      icon: ShoppingCart,
      title: "Build your perfect cart",
      description:
        "Review product recommendations, optimize your cart, and approve your final selection.",
    },
  ];

  return (
    <section className="bg-gray-50 px-6 py-20">
      <h2 className="text-3xl font-bold text-center">Shopping Made Smarter, In Three Simple Steps</h2>

      <p className="mt-4 text-center text-gray-600 mx-auto">
        ShopPilot makes finding the right products easier through intelligent
        conversations and personalized recommendations.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div key={step.number} className="border p-6 rounded-xl shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <Icon size={32} />
                <span className="text-sm font-semibold text-gray-400">{step.number}</span>
              </div>

              <h3 className="text-xl font-semibold">{step.title}</h3>

              <p className="mt-3 text-gray-600">{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HowItWorks;
