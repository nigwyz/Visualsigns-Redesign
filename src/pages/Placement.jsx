import { Helmet } from "react-helmet-async";
import PlacementApp from "../components/sites/visualsigns/PlacementApp";
import "../components/sites/visualsigns/placement.css";

export default function Placement() {
  return (
    <>
      <Helmet>
        <title>VisualSigns Academy · اختبار تحديد المستوى</title>
        <meta
          name="description"
          content="اختبار تحديد المستوى المجاني من VisualSigns Academy في الإنجليزية والفرنسية (CEFR A1–C2). اعرف مستواك مع الاستماع والتوصية بالفوج المناسب."
        />
        <link rel="canonical" href="https://visualsignsacademy.com/test" />
        <meta property="og:title" content="VisualSigns Academy · اختبار تحديد المستوى" />
        <meta
          property="og:description"
          content="اعرف مستواك في الإنجليزية أو الفرنسية مجانًا، من A1 إلى C2 مع الاستماع."
        />
        <meta property="og:url" content="https://visualsignsacademy.com/test" />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/png" sizes="96x96" href="/sites/visualsigns/brand/favicon-96.png" />
      </Helmet>
      <PlacementApp />
    </>
  );
}
