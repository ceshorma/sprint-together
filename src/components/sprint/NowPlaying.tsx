"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Music, Volume2, VolumeX, ChevronDown, Play, Pause, SkipForward, ExternalLink } from "lucide-react";

interface Track {
    title: string;
    artist: string;
    albumArt: string;
    duration: string;
    progress: number; // 0-100
}

type MusicMode = "spotify" | "youtube" | "ambient" | "silence";

interface Playlist {
    id: string;
    name: string;
    emoji: string;
    description: string;
}

const playlists: Playlist[] = [
    { id: "focus", name: "Deep Focus", emoji: "🎯", description: "Instrumental concentration" },
    { id: "lofi", name: "Lo-fi Beats", emoji: "🌙", description: "Chill study vibes" },
    { id: "classical", name: "Classical", emoji: "🎻", description: "Timeless focus music" },
    { id: "nature", name: "Nature Sounds", emoji: "🌲", description: "Forest & rain" },
    { id: "cafe", name: "Coffee Shop", emoji: "☕", description: "Ambient cafe noise" },
];

// Demo track data
const demoTrack: Track = {
    title: "Weightless",
    artist: "Marconi Union",
    albumArt: "https://i.scdn.co/image/ab67616d0000b273c5545f737b16ad5ee767b62a",
    duration: "8:09",
    progress: 35,
};

export function NowPlaying() {
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const [currentPlaylist, setCurrentPlaylist] = useState<Playlist>(playlists[0]);
    const [mode, setMode] = useState<MusicMode>("spotify");

    const currentPlaylistInfo = playlists.find((p) => p.id === currentPlaylist.id) || playlists[0];

    return (
        <Card className="overflow-hidden">
            <CardContent className="p-0">
                {/* Now Playing Header */}
                <div className="px-4 py-2 bg-gradient-to-r from-green-500/10 to-emerald-500/5 border-b flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Music className="h-4 w-4 text-green-600" />
                        <span className="text-xs font-medium text-green-600">Now Playing</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => setIsMuted(!isMuted)}
                        >
                            {isMuted ? (
                                <VolumeX className="h-3 w-3 text-muted-foreground" />
                            ) : (
                                <Volume2 className="h-3 w-3" />
                            )}
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-6 gap-1 text-xs px-2">
                                    {currentPlaylistInfo.emoji} {currentPlaylistInfo.name}
                                    <ChevronDown className="h-3 w-3" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuLabel>Choose Playlist</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {playlists.map((playlist) => (
                                    <DropdownMenuItem
                                        key={playlist.id}
                                        onClick={() => setCurrentPlaylist(playlist)}
                                        className="cursor-pointer"
                                    >
                                        <span className="mr-2">{playlist.emoji}</span>
                                        <div className="flex flex-col">
                                            <span className="font-medium">{playlist.name}</span>
                                            <span className="text-xs text-muted-foreground">
                                                {playlist.description}
                                            </span>
                                        </div>
                                        {currentPlaylist.id === playlist.id && (
                                            <span className="ml-auto text-green-600">✓</span>
                                        )}
                                    </DropdownMenuItem>
                                ))}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="cursor-pointer text-muted-foreground">
                                    <ExternalLink className="h-3 w-3 mr-2" />
                                    Open in Spotify
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                {/* Track Info */}
                <div className="p-3">
                    <div className="flex items-center gap-3">
                        {/* Album Art */}
                        <motion.div
                            animate={{ rotate: isPlaying ? 360 : 0 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="relative"
                        >
                            <div className="h-12 w-12 rounded-full overflow-hidden ring-2 ring-primary/20">
                                <img
                                    src={demoTrack.albumArt}
                                    alt={demoTrack.title}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="h-3 w-3 rounded-full bg-background" />
                            </div>
                        </motion.div>

                        {/* Track Details */}
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{demoTrack.title}</p>
                            <p className="text-xs text-muted-foreground truncate">{demoTrack.artist}</p>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center gap-1">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => setIsPlaying(!isPlaying)}
                            >
                                {isPlaying ? (
                                    <Pause className="h-4 w-4" />
                                ) : (
                                    <Play className="h-4 w-4" />
                                )}
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <SkipForward className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2 flex items-center gap-2">
                        <span className="text-[10px] text-muted-foreground tabular-nums">2:50</span>
                        <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-green-500 rounded-full"
                                initial={{ width: `${demoTrack.progress}%` }}
                                animate={{ width: isPlaying ? "100%" : `${demoTrack.progress}%` }}
                                transition={{ duration: isPlaying ? 320 : 0, ease: "linear" }}
                            />
                        </div>
                        <span className="text-[10px] text-muted-foreground tabular-nums">{demoTrack.duration}</span>
                    </div>

                    {/* Who added this */}
                    <div className="mt-2 flex items-center justify-between">
                        <p className="text-[10px] text-muted-foreground">
                            Added by <span className="font-medium text-foreground">Sarah</span> • Team playlist
                        </p>
                        <div className="flex -space-x-1">
                            {["🎧", "🎧", "🎧"].map((_, i) => (
                                <div
                                    key={i}
                                    className="h-4 w-4 rounded-full bg-muted flex items-center justify-center text-[8px] ring-1 ring-background"
                                >
                                    {_}
                                </div>
                            ))}
                            <span className="text-[10px] text-muted-foreground ml-1">3 listening</span>
                        </div>
                    </div>
                </div>

                {/* Connect Prompt (for non-connected state) */}
                <div className="px-3 pb-3">
                    <div className="p-2 rounded-lg bg-muted/50 border border-dashed border-muted-foreground/20">
                        <p className="text-[10px] text-center text-muted-foreground">
                            🎵 Connect Spotify to share what you're listening to
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
