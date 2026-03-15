import dynamic from "next/dynamic";

const RewardsTable = dynamic(() => import("../components/RewardsTable"), {
  ssr: false,
});

export default function Home() {
  return <RewardsTable />;
}
