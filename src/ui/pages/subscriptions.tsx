import Loader from "@/src/component/Loader";
import PlanCard from "@/src/component/PlanCard";
import { loadStripe, Stripe } from "@stripe/stripe-js";
import { useRouter } from "next/router";
import { useContext, useState } from "react";
import AuthGuard from "@/src/component/AuthGuard";
import AppContext from "@/src/context/Context";

interface Options {
  mode?: any;
  currency?: any;
  amount?: any;
  paymentMethodTypes: any;
  paymentMethodCreation: any;
}

const options: Options = {
  mode: "payment",
  currency: "usd",
  amount: 123,
  paymentMethodTypes: ["card"],
  paymentMethodCreation: "manual",
};

const SubscriptionAI = (props: any) => {
  const router = useRouter();
  const { activePlan } = props;
  const [loading, setLoading] = useState<boolean>(false);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [planType, setPlanType] = useState("");
  const { color, theme} = useContext(AppContext);

  const stripePromise: Promise<Stripe | null> = process.env
    .NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
    : Promise.resolve(null);

  const showPaymentPopup = (index: any) => {
    router.push(`/payments/${index === 1 ? "ai_silver" : "ai_gold"}`);
  };

  const showBoth = activePlan === undefined ? true : false;

  return loading ? (
    <div className="flex justify-center items-center w-full">
      <Loader />
    </div>
  ) : (
    <div>
      <div className="flex flex-col items-center lg:flex-row flex-wrap justify-center w-full mt-16">
        <PlanCard
          slug="free"
          name="Free Plan"
          tag={"Have a Free Trial on us!"}
          price={0}
          index={0}
          showPaymentPopup={showPaymentPopup}
          features={[
            "3 candidate reveals",
            `Filter through 100's of sourced candidates`,
            "See analysis of matched authenticity",
            "Gain contactable information to pursue",
            "No reveal rollovers",
          ]}
          color={color}
          theme={theme}
        />
        <PlanCard
          showBoth={showBoth}
          disclaimer={"* Includes prior plan benefits."}
          slug="ai_silver"
          active={activePlan === "ai_silver" ? true : false}
          name="AI-Silver"
          tag={"Best for 1 Job Requisition per month."}
          price={299}
          index={1}
          showPaymentPopup={showPaymentPopup}
          features={[
            "30 candidate reveals/month",
            "Export candidates into your hiring process",
            "Chat GPT matching option",
            `AI matching option (SD's proprietary technology)*`,
            "No reveal rollovers",
          ]}
          color={color}
          theme={theme}
        />
        <PlanCard
          showBoth={showBoth}
          disclaimer={"* Includes prior plan benefits."}
          slug="ai_gold"
          active={activePlan === "ai_gold" ? true : false}
          name="AI-Gold"
          tag={"Best for Multiple Job Requisitions per month."}
          price={695}
          index={2}
          showPaymentPopup={showPaymentPopup}
          features={[
            "100 candidate reveals/month",
            "Processing of Internal Company Jobs",
            "Multi-user management",
            "Volume and Enterprise solutions available",
            "Reveal rollovers (use unused credits the following months)",
          ]}
          color={color}
          theme={theme}
        />
      </div>
    </div>
  );
};

export default AuthGuard(SubscriptionAI);

