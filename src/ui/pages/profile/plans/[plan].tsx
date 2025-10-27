import AuthGuard from "@/src/component/AuthGuard";
import Breadcrumbs from "@/src/component/BreadCrumbs";
import CrispChat from "@/src/component/CrispChat";
import DashboardHeader from "@/src/component/Dashboard/DashboardNavbar";
import FullServiceSubPage from "@/src/component/FullServiceSubPage";
import SideMenu from "@/src/component/sideMenu";
import axios from "axios";
import {useRouter} from "next/router";
import {useContext, useEffect, useState} from "react";
import SubscriptionAI from "../../subscriptions";
import ScreeningCredits from "@/src/component/screeningCredits";
import AppContext from "@/src/context/Context";
import {colorToRGBA} from "@/src/utils/misc";
import AISubscription from "@/src/component/AISubscription";
import ScreeningCreditsCardAdmin from "@/src/component/ScreenCreditsAdmin";

const Plans = () => {
    const router = useRouter();
    let user: any = JSON.parse(localStorage.getItem("user")!);
    let companyid: any = user.company_id ? user.company_id : null;
    const {plan} = router.query;
    const [showFirst, setShowFirst] = useState(plan?.includes("screening_credits"));
    const [showSecond, setShowSecond] = useState(
        plan?.includes("ai_subscription")
    );
    const [showThird, setShowThird] = useState(plan?.includes("full_service"));
    const [showFourth, setShowFourth] = useState(
      plan?.includes("job_screening_plan")
    );
    const [loading, setLoading] = useState<boolean>(false);
    const [data, setData] = useState();

    const [activeSubscription, setActiveSubscription] = useState();
    const [openChat, setOpenChat] = useState<boolean>(false);
    const {color,theme} = useContext(AppContext);

    useEffect(() => {
        getPurchasedPlan();
    }, [])

    const getPurchasedPlan = async () => {
        try {
            setLoading(true);
            let res = await axios.get(
                `${process.env.NEXT_PUBLIC_DOMAIN}/clients/${window.location.hostname.split('.')[0]}/api/companies/${companyid}/subscriptions/`,
                {
                    withCredentials: true,
                }
            );
            let data = res.data;
            setData(res.data);
            if (res.data.length > 0) {
                setActiveSubscription(
                    res.data.find(
                        (subscription: any) => subscription.plan_type === "subscription"
                    ).subscription
                );
            }
            return data;
        } catch (err) {
        } finally {
            setLoading(false);
        }
    };

    const openFirstSection = () => {
        setShowThird(false);
        setShowSecond(false);
        setShowFourth(false);
        setShowFirst(true);
        router.push("/profile/plans/screening_credits");
    };

     const openSecondSection = () => {
      setShowThird(false);
      setShowFirst(false);
      setShowFourth(false);
      setShowSecond(true);
      router.push("/profile/plans/ai_subscription");
     };

    const openThirdSection = () => {
        setShowSecond(false);
        setShowFirst(false);
        setShowFourth(false);
        setShowThird(true);
        router.push("/profile/plans/full_service");
    };

    const openFourthSection = () => {
      setShowSecond(false);
      setShowFirst(false);
      setShowThird(false);
      setShowFourth(true);
      router.push("/profile/plans/job_screening_plan");
  };

    



    return (
      <div
        style={{
          backgroundColor: color?.outerBg,
          color: color?.secondaryAccent,
        }}
        className="min-h-screen flex flex-col"
      >
        <div className="h-16">
          <DashboardHeader />
        </div>
        <div className="flex flex-grow">
          <SideMenu active="plans" />
          <main
            style={{ backgroundColor: color?.innerBg }}
            className="flex-1 justify-between my-6 sm:mx-6 mx-2"
          >
            <div className="lg:px-2 pt-2 w-2/3 flex justify-between">
              <div className="w-[48vw]">
                <Breadcrumbs
                  title="Job Postings"
                  backPage={""}
                  link={(user.role === 'admin' || user.role === 'manager') ? "/admin/jobs" : "/dashboard"  }
                />
              </div>
              <div
  style={{
    borderColor: colorToRGBA(color?.secondaryAccent, color?.opacity),
  }}
  className="text-sm font-medium text-center flex justify-center items-center w-full"
>
  {/* Tab Buttons */}
  <div className="flex w-full justify-center gap-4">
  {(user.role === 'admin') && <button
      style={
        showFirst
          ? {
              color: theme?.colors?.primary || color?.primaryAccent,
              borderColor: theme?.colors?.primary || color?.primaryAccent,
            }
          : {}
      }
      onMouseEnter={(e) => {
        if (!showFirst) {
          e.currentTarget.style.color = theme?.colors?.primary || color?.primaryAccent;
          e.currentTarget.style.borderColor = theme?.colors?.primary || color?.primaryAccent;
        }
      }}
      onMouseLeave={(e) => {
        if (!showFirst) {
          e.currentTarget.style.color = color?.secondaryAccent;
          e.currentTarget.style.border = "none";
        }
      }}
      className={`${
        showFirst
          ? "inline-block p-4 border-b-2 rounded-t-lg active"
          : "inline-block p-4 rounded-t-lg"
      }`}
      onClick={openFirstSection}
    >
      Credits
    </button>}
    {user.role === 'employer' && <button
      style={
        showSecond
          ? {
              color: theme?.colors?.primary || color?.primaryAccent,
              borderColor: theme?.colors?.primary || color?.primaryAccent,
            }
          : {}
      }
      onMouseEnter={(e) => {
        if (!showSecond) {
          e.currentTarget.style.color = theme?.colors?.primary || color?.primaryAccent;
          e.currentTarget.style.borderColor = theme?.colors?.primary || color?.primaryAccent;
        }
      }}
      onMouseLeave={(e) => {
        if (!showSecond) {
          e.currentTarget.style.color = color?.secondaryAccent;
          e.currentTarget.style.border = "none";
        }
      }}
      className={`${
        showSecond
          ? "inline-block p-4 border-b-2 rounded-t-lg active"
          : "inline-block p-4 rounded-t-lg"
      }`}
      onClick={openSecondSection}
    >
      Subscription AI
    </button>}
    {(user.role === 'admin') && <button
      style={
        showFourth
          ? {
              color: theme?.colors?.primary || color?.primaryAccent,
              borderColor: theme?.colors?.primary || color?.primaryAccent,
            }
          : {}
      }
      onMouseEnter={(e) => {
        if (!showFourth) {
          e.currentTarget.style.color = theme?.colors?.primary || color?.primaryAccent;
          e.currentTarget.style.borderColor = theme?.colors?.primary || color?.primaryAccent;
        }
      }}
      onMouseLeave={(e) => {
        if (!showFourth) {
          e.currentTarget.style.color = color?.secondaryAccent;
          e.currentTarget.style.border = "none";
        }
      }}
      className={`${
        showFourth
          ? "inline-block p-4 border-b-2 rounded-t-lg active"
          : "inline-block p-4 rounded-t-lg"
      }`}
      onClick={openFourthSection}
    >
      Job Screening
    </button>}
    <button
      style={
        showThird
          ? {
              color: theme?.colors?.primary || color?.primaryAccent,
              borderColor: theme?.colors?.primary || color?.primaryAccent,
            }
          : {}
      }
      onMouseEnter={(e) => {
        if (!showThird) {
          e.currentTarget.style.color = theme?.colors?.primary || color?.primaryAccent;
          e.currentTarget.style.borderColor = theme?.colors?.primary || color?.primaryAccent;
        }
      }}
      onMouseLeave={(e) => {
        if (!showThird) {
          e.currentTarget.style.color = color?.secondaryAccent;
          e.currentTarget.style.border = "none";
        }
      }}
      className={`${
        showThird
          ? "inline-block p-4 border-b-2 rounded-t-lg active"
          : "inline-block p-4 rounded-t-lg"
      }`}
      onClick={openThirdSection}
    >
      {user.role === 'admin' || user.role === 'manager' ? 'Flips' : 'Full Service'}
    </button>
  </div>
</div>

            </div>

            <div className="">
              <div className="">
                {
                  showFirst && <ScreeningCreditsCardAdmin/>
                }
                {showSecond && (user.role === 'employer') &&
                (
                  <SubscriptionAI activePlan={activeSubscription} />
                )}
                {showThird && <FullServiceSubPage role={user?.role}/>}
                {showFourth && user.role === 'admin' && <ScreeningCredits color={color} theme={theme}/>}
              </div>
            </div>
            {openChat && <CrispChat />}
          </main>
        </div>
      </div>
    );
};

export default AuthGuard(Plans);