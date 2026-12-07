import {Trash} from 'lucide-react'
import {Heart} from 'lucide-react'

const BookmarkList = ({ e, dltCard }) => {
    return (
        <div
            style={{ backgroundImage: `url(${e.coverPhoto})` }}
            className="relative mb-5 min-h-64 w-full overflow-hidden rounded-xl bg-cover bg-center shadow-lg"
        >
            <div className="absolute inset-0 bg-black/60"></div>

            <div className="relative z-10 flex min-h-64 flex-col justify-end p-5 text-white">

                <h2 className="mb-3 text-xl font-bold">
                    {e.name}
                </h2>

                <article className="text-sm leading-relaxed text-gray-200">
                    {e.description}
                </article>

                <div className="flex justify-around my-4 text-gray-300">
                    <p>{e.publishedDate}</p>
                    <div className='flex items-center gap-1'>
                        <Heart />
                        <p>{e.likes}</p>
                    </div>
                </div>

                <button onClick={() => {
                    dltCard(e.id)
                }}><div className='flex gap-3 justify-center bg-red-950 py-5 rounded-full mt-5'><Trash /> Delete</div></button>

            </div>
        </div>
    );
};

export default BookmarkList;
