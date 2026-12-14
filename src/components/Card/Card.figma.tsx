/* @ds-generated — `pnpm ds:gen` regenerated file.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(Card, "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5400", {
  props: {},
  example: () => (
    <Card
      variant="listing"
      location="Groveland, California"
      subtitle="Yosemite National Park"
      dates="Oct 23 – 28"
      pricePerNight={289}
      rating={4.91}
    />
  ),
});
