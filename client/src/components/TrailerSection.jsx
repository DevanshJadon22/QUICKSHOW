import React, { useState } from "react";
import ReactPlayer from "react-player";
import { dummyTrailers } from "../assets/assets";
import BlurCircle from "./BlurCircle";
import { PlayCircleIcon } from "lucide-react";

const TrailerSection = () => {

    const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0])
    const [isPlaying, setIsPlaying] = useState(false)

    return (
        <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
            <p className='text-gray-300 font-medium text-lg max-w-[960px] mx-auto'>Trailers</p>

            <div className="relative mt-6 flex justify-center">
                <BlurCircle top="-100px" right="-100px" />
                <div className="w-full max-w-[960px] h-[540px] rounded-lg overflow-hidden bg-gray-900 relative group">
                    {!isPlaying ? (
                        <div
                            className="absolute inset-0 flex items-center justify-center cursor-pointer group"
                            onClick={() => setIsPlaying(true)}
                        >
                            <img
                                src={currentTrailer.image}
                                alt="Trailer Thumbnail"
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                            />

                            {/* Title Overlay */}
                            <div className="absolute top-4 left-4 right-4 z-10">
                                <h3 className="text-white text-xl md:text-2xl font-semibold drop-shadow-lg line-clamp-2">
                                    {currentTrailer.title}
                                </h3>
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center pl-1 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
                                        <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <ReactPlayer
                            url={currentTrailer.videoUrl}
                            controls={true}
                            playing={true}
                            width="100%"
                            height="100%"
                            config={{
                                youtube: {
                                    playerVars: { showinfo: 1 }
                                }
                            }}
                        />
                    )}
                </div>
            </div>
            <div className='group grid grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3x1 mx-auto'>
                    {
                        dummyTrailers.map((trailer)=>(
                            <div key={trailer.image} className="relative
                            group-hover:not-hover:opacity-50 hover:-translate-y-1 duration-300
                            transition max-md:h-60 md:max-h-60 cursor-pointer" onClick={()=>setCurrentTrailer(trailer)}> 
                                <img src={trailer.image} alt="Trailer" className="rounded-lg w-full h-full object-cover brightness-75" />
                                <PlayCircleIcon strokeWidth={1.6} className="absolute top-1/2 left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2 -translate-y-1/2"/>
                            </div>
                        ))
                    }
            </div>
        </div>
    )
}

export default TrailerSection