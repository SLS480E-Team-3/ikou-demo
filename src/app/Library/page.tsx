import LibraryScene from "@/components/Game/scene/LibraryScene"

export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ shelf?: string }> }) {
    const { shelf } = await searchParams
    return <LibraryScene shelfId={shelf ? Number(shelf) : undefined} />
}
// /Library: the library room, opened by the island's book button. A book's
// ◀ comes back as /Library?shelf=<id>, which spawns the player at that shelf
// with its modal open; an unknown id is ignored (plain room). A server page
// so it can read searchParams without a Suspense boundary; LibraryScene's ◀
// defaults to '/', which forwards to the player's last island
