import React from "react";
import ScreeningCreditsCard from "./screeningCreditsCard";

export default function ScreeningCredits(props: any) {
  const { color,theme } = props;
  return (
    <>
      <div className="py-4">
        <div className="container mx-auto px-4">
          <div className="md:flex md:justify-center md:mt-6 md:pt-2 mt-3">
            <ScreeningCreditsCard
              heading="Job Screening Plan"
              subHeading="1000 Job screenings"
              price="75"
              features={[
                "Optimized analysis of matched authenticity",
                "Export candidates into your hiring process",
              ]}
              paymentURL="starter_screening"
              color={color}
              theme={theme}
            />
          </div>
        </div>
      </div>
    </>
  );
}