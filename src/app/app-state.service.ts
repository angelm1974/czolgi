import { Injectable, computed, signal } from "@angular/core";
import { Pokoj,Gracz } from "./models";

export type ViewMode = 'nickname' | 'pokoj' | 'gra';

@Injectable({ providedIn: 'root' })
export class AppStateService {
    currentView = signal<ViewMode>('nickname');

    nickname = signal<string>('');
    pokoj = signal<string>('');

    pokoje = signal<Pokoj[]>([]);
    gracze = signal<Gracz[]>([]);

    me = signal<Gracz | null>(null);
    canEnterLobby = computed(() => this.nickname().length > 2);

    drabinka = computed(() => 
        [...this.gracze()].sort((a, b) => b.wynik - a.wynik)
    );
}