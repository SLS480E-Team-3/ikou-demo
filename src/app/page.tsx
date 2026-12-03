import LandingScene from "@/components/Landing/LandingScene"

export default function Page() {
    return <LandingScene />
}
// page: **client redirect to the island last opened in this browser** ->
// **the landing page (LandingScene)**, reason: issue #15, mechanism: the
// title screen's Play button does that redirect now (after its 3s sail), so
// / shows the logo first instead of jumping straight into the game
