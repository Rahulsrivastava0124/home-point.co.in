import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import HeroImage from "../../assets/Banner_img.jpg";
import "./Hero.css";
import Model from "../utils/popModel/Model";
import Banner from "../utils/HeroBanner/Banner";
import ErrorFallback from "../utils/Status/ErrorFallback";
import { fetchJson } from "../../config";

export default function Hero() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const {
    data: heroData,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["heroData"],
    queryFn: () => fetchJson("/homehero"),
  });

  if (isLoading)
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] w-full animate-pulse bg-gray-100 rounded-2xl">
        <div className="w-3/4 h-10 bg-gray-200 rounded-full mb-4" />
        <div className="w-1/2 h-6 bg-gray-200 rounded-full mb-2" />
        <div className="w-1/3 h-6 bg-gray-200 rounded-full mb-2" />
        <div className="w-1/2 h-6 bg-gray-200 rounded-full mb-2" />
        <div className="w-1/4 h-6 bg-gray-200 rounded-full mb-2" />
        <div className="w-1/2 h-6 bg-gray-200 rounded-full" />
        <span className="sr-only">Loading...</span>
      </div>
    );
  if (isError)
    return (
      <div className="md:mx-10 mx-1 rounded-2xl bg-gray-100">
        <ErrorFallback
          className="h-[50vh]"
          title="Couldn't load the banner"
          message={error?.message}
          onRetry={() => refetch()}
          retrying={isFetching}
        />
      </div>
    );

  // API may return an array, a single object, or nothing yet.
  const raw = heroData?.data;
  const hero = Array.isArray(raw) ? raw[0] : raw;
  const value = hero?.value;

  // Transform the API object to the array format expected by Banner
  const heroStats =
    value && typeof value === "object"
      ? [
          { title: "brokerage", value: value.brokerage, suffix: "%" },
          { title: "Projects", value: value.projects, suffix: "+" },
          { title: "Developers", value: value.developers, suffix: "+" },
          { title: "Happy client", value: value.happyClient, suffix: "+" },
        ]
      : [];

  return (
    <>
      <Banner
        data={heroStats}
        search={true}
        img={hero?.image || HeroImage}
      />
      {showModal && <Model onClose={() => setShowModal(false)} />}
    </>
  );
}
