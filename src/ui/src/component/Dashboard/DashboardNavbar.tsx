import { faEye, faMoneyBills } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Popover } from "@headlessui/react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Key, useContext, useEffect, useState } from "react";
import Usermenu from "./UserMenu";
import StartDatePopOverComponent from "../StartDatePopOverComponent";
import { getCreditsLeft } from "@/src/services/common.service";
import CustomizationsData from "@/src/utils/CustomizationData";
import AppContext from "@/src/context/Context";
import Image from "next/image";

declare global {
  interface Window {
    gtranslateSettings?: any;
  }
}

export default function DashboardHeader(props: any) {
  const { companyName, section } = props;
  const { color, trainedCandidatesModal, setTrainedCandidatesModal, screeningCredits, setScreeningCredits, theme } =
    useContext(AppContext);
  const [role, setRole] = useState(null);
  const [subscriptionType, setSubscriptionType] = useState<any>();
  const [candidateScope, setCandidateScope] = useState<string>("");
  const customizationsData: any = CustomizationsData[4].data;
  //const user = JSON.parse(localStorage.getItem("user") || "{}");
  
  const router = useRouter();


  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user) {
      router.push("/dashboard");
    } else {
      setRole(user.role);
      setSubscriptionType(user.subscription_type);
      setCandidateScope(user?.company_details?.candidate_scope);
    }
  });
 
  useEffect(() => {
    //if (typeof window !== 'undefined') {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user?.role === "employer" || user?.role === "hiring_manager") {
      getCreditsLeft().then((data) => {
        if(data){
          data.reveals_left = data?.screening_records_left;
          localStorage.setItem('user', JSON.stringify({...user, reveals_left: data.reveals_left}));
          setScreeningCredits(
            data?.screening_records_left ? data?.screening_records_left : 0
          );
        }
      });
    }
  }, [router.pathname]);
 
  const HeaderIconText = (props: any) => {
    return (
      <div className="justify-between items-center flex font-light m-0 p-0 h-5">
        <div className="mr-3">
          <StartDatePopOverComponent
            ChildElement={<FontAwesomeIcon icon={props.icon} className="h-3" />}
            popOverText={props.text}
          />
        </div>
        <div className="font-semibold text-sm pl-2">{props.number}</div>
      </div>
    );
  };
  
  const handleSubscriptionNavigation = ()=>{
    if(role === 'employer' || role === 'manager'){
      router.push("/profile/plans/ai_subscription")
    }
    else{
      router.push("/profile/plans/screening_credits")
    }
  }
  return (
    <div className="flex flex-col w-full fixed top-0 z-40">
      <div style={{ backgroundColor: color?.innerBg }} className="shadow">
        <div className="mx-auto flex justify-between px-2 sm:px-4 lg:px-8">
          <Popover className="flex h-16 justify-between w-screen">
            <div className="flex items-center px-2 lg:px-0 space-x-6">
            {/* <div className="flex px-2 lg:px-0"> */}
              <div>
              {/* <div className="flex items-center"> */}
                <Link
                  href={
                    role === "admin" || role === 'manager'
                      ? "/admin/jobs"
                      : role === "job_seeker"
                      ? "candidate/dashboard"
                      : "/dashboard"
                  }
                  passHref
                >
                  <Image
                    src={theme?.logo || customizationsData.logo}
                    width={customizationsData.width}
                    height={customizationsData.height}
                    alt="logo"
                  />
                </Link>
              </div>
            
            </div>
            {section != "shared" && (
              <div className="flex items-center justify-end">
                <div className="flex items-center justify-end">
                  {/* {role === "employer" && */}
                  {
                    // subscriptionType !== "full_service" && (
                    (
                    (
                      <>
                        <div className="gtranslate_wrapper px-4 py-2 rounded mr-4"></div> {/* Google Translate Here */}
                      <div style={{
                          backgroundColor: theme?.colors?.primary || color?.primaryAccent,
                          color: color?.btnAccent,
                        }
                      }
                        className="px-4 py-2 rounded mr-4"
                      >
                        <button onClick={handleSubscriptionNavigation}>Hiring Help</button>
                      </div>
                      { (role === "employer" || role === 'hiring_manager') &&
                          <div
                          style={{
                            backgroundColor: theme?.colors?.primary || color?.primaryAccent,
                            color: color?.btnAccent,
                          }
                        }
                          className="px-4 py-2 justify-between rounded items-center font-light mr-4"
                        >
                          <HeaderIconText
                            number={screeningCredits}
                            text={"Reveals left"}
                            icon={faMoneyBills}
                          />
                          
                        </div>  
                      }  
                      </>
                    )
                  )}

                  {(role === "admin" || role === 'manager')&& (
                    <>
                      {customizationsData.adminCards.map(
                        (card: any, index: Key) => (
                          <Link
                            href={card.linkTo}
                          key={index}
                            style={
                              section === card.title.toLowerCase()
                                ? {
                                    color: theme?.colors?.primary || color?.primaryAccent,
                                  }
                                : {
                                    color: color?.secondaryAccent,
                                  }
                            }
                            className="mr-5 cursor-pointer pl-5 text-base hidden md:block font-semibold"
                            passHref
                          >
                            <FontAwesomeIcon
                              icon={card.icon}
                              className="h-4 mr-2 cursor-pointer"
                            />
                            {card.title}
                          </Link>
                        )
                      )}
                     
                          <div
                          style={{
                            backgroundColor: theme?.colors?.primary || color?.primaryAccent,
                            color: color?.btnAccent,
                          }
                        }
                          className="px-4 py-1 justify-between rounded items-center font-light"
                        >
                          <HeaderIconText
                            number={screeningCredits}
                            text={"Credits left"}
                            icon={faMoneyBills}
                          />
                           <HeaderIconText
                          number={screeningCredits}
                          text={"Screenings Left"}
                          icon={faEye}
                        />
                        </div>  
                    </>
                    
                  )}
                  <div className="flex items-center justify-end h-12">
                    <div className="flex items-center justify-end ml-2">
                      {(role !== "admin" || role !=="employer" || role !== 'manager') && (
                        <div className="mr-2"> {companyName} </div>
                      )}
                      <Usermenu
                        isAdmin={(role != "admin" || role != 'manager') ? false : true}
                        role={role}
                        color={color}
                        customizationsData={customizationsData}
                        trainedCandidatesModal={trainedCandidatesModal}
                        setTrainedCandidatesModal={setTrainedCandidatesModal}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Popover>
        </div>
      </div>
    </div>
  );
}