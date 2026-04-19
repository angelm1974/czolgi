import { Injectable, inject } from '@angular/core';
import { push, ref, set, onValue, get, update } from 'firebase/database';
import { database } from './firebase';
import { AppStateService } from './app-state.service';
import { Pokoj } from './models';

@Injectable({
  providedIn: 'root'
})
export class LobbyService {
  private state =inject(AppStateService);

  listenRooms() {
    const roomsRef = ref(database, 'lobby/rooms');


    onValue(roomsRef, (snapshot) => {
        const data = snapshot.val() ?? {};
        const rooms: Pokoj[] = Object.values(data).map(([id, value]: any ) => ({ id, ...value }));
        this.state.pokoje.set(
            rooms.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        );
    });
    }

    async createRoom(nazwa: string, maxGraczy: number) {
        const roomsRef = ref(database, 'lobby/rooms');
        const roomId = roomsRef.key ?? '';

        await set(ref(database, `lobby/rooms/${roomId}`), {
            nazwa: `Pokój ${nazwa}`,
            status: 'waiting',
            maxGraczy: 4,
            playersCount: 0,
            createdAt: new Date().toISOString(),
            gracze: []
        });

        return roomId;
    }

    async joinRoom(roomId: string) {
        const roomRef = ref(database, `lobby/rooms/${roomId}`);
        const roomSnapshot = await get(roomRef);
        
        this.state.pokoj.set(roomId);
        this.state.currentView.set('gra');
    }

    async incrementPlayerCount(roomId: string) {
        const roomRef = ref(database, `lobby/rooms/${roomId}`);
        const roomSnapshot = await get(roomRef);
        const roomData = roomSnapshot.val();
        if (!roomData) return;

        await update(roomRef, {
            playersCount: (roomData.playersCount || 0) + 1
        });
    }

    async decrementPlayerCount(roomId: string) {
        const roomRef = ref(database, `lobby/rooms/${roomId}`);
        const roomSnapshot = await get(roomRef);
        const roomData = roomSnapshot.val();
        if (!roomData) return;

        await update(roomRef, {
            playersCount: Math.max(0, (roomData.playersCount || 1) - 1)
        });
    }

}