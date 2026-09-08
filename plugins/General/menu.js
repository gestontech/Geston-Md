import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import { generateWAMessageFromContent, proto } from '@whiskeysockets/baileys';
import { getDeviceMode } from '../../lib/deviceMode.js';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { ButtonV2 } from '@whiskeysockets/baileys';
import { getGreeting } from '../../lib/language.js';

const getTimeGreeting = () => {
    try { return getGreeting(); } catch {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return 'Good morning';
        if (hour >= 12 && hour < 17) return 'Good afternoon';
        if (hour >= 17 && hour < 21) return 'Good evening';
        return 'Good night';
    }
};

export default {
    name: 'menu',
    aliases: ['commands', 'list', 'cmds', 'm', 'cmd', 'commandlist', 'allcmds'],
    description: 'Displays the Geston-MD command menu',
    run: async (context) => {
        const { client, m, mode, pict, botname, prefix } = context;

        await client.sendMessage(m.chat, { react: { text: 'ð¤', key: m.key } });

        const bodyText = m.body || '';
        const cleanText = bodyText.trimStart().slice(prefix.length).trimStart();
        const firstWord = cleanText.split(' ')[0].toLowerCase();

        if (cleanText !== '' && !['menu', 'commands', 'list', 'cmds', 'm', 'help', 'cmd', 'commandlist', 'allcmds'].includes(firstWord)) {
            const commandName = cleanText.split(' ')[0];
            return sendInteractive(client, m, `â­ââ ã EÊÊá´Êã\nâ Yo ${m.pushName}, what's with the\nâ extra bullshit after "${commandName}"?\nâ Just type *${prefix}menu* properly, moron.\nâ°âââââââââââââââ\n> Â©ðð¨ð°ðð«ðð ððð¬ð­ð¨ð§ ðððð¡`);
        }

        const greeting = getTimeGreeting();
        const menuText =
            `â­ââ ã Má´É´á´ã\n` +
            `â \n` +
            `â ${greeting}, @${m.sender.split('@')[0].split(':')[0]}\n` +
            `â \n` +
            `â Bot: GESTON-MD\n` +
            `â Prefix: ${prefix}\n` +
            `â Mode: ${mode}\n` +
            `â \n` +
            `â Select a category below.\n` +
            `â°âââââââââââââââ`;

        const sections = [
            {
                title: 'â ð¾ð¤ð§ð ð¾ð¤ð¢ð¢ðð£ðð¨ â',
                highlight_label: 'Â© ä¸¨å å',
                rows: [
                    { title: 'ðð®ð¥ð¥ððð§ð®', description: 'Display all commands', id: `${prefix}fullmenu` },
                    { title: 'ððð¯', description: 'Send developer contact', id: `${prefix}dev` },
                    { title: 'ððð©ð¨ð«ð­', description: 'Report a bug to dev', id: `${prefix}report` },
                ] },
            {
                title: 'ðð£ðð¤ ð½ð¤ð©',
                highlight_label: 'Â© ä¸¨å å',
                rows: [
                    { title: 'ðð¢ð§ð ', description: 'Check bot speed', id: `${prefix}ping` },
                    { title: 'ððð­ð­ð¢ð§ð ð¬', description: 'Show bot settings', id: `${prefix}settings` },
                    { title: 'ðð¨ðð', description: 'Toggle bot mode', id: `${prefix}mode` },
                    { title: 'ðð©ð­ð¢ð¦ð', description: 'Check how long bot has been running', id: `${prefix}uptime` },
                ] },
            {
                title: 'ð¾ðð©ððð¤ð§ð® ððð£ðªð¨',
                highlight_label: 'Â© ä¸¨å å',
                rows: [
                    { title: 'ððð§ðð«ðð¥ððð§ð®', description: 'General commands', id: `${prefix}generalmenu` },
                    { title: 'ððð­ð­ð¢ð§ð ð¬ððð§ð®', description: 'Bot settings commands', id: `${prefix}settingsmenu` },
                    { title: 'ðð°ð§ðð«ððð§ð®', description: 'Owner only commands', id: `${prefix}ownermenu` },
                    { title: 'ðð«ð¨ð®ð©ððð§ð®', description: 'Group management', id: `${prefix}groupmenu` },
                    { title: 'ððððð§ð®', description: 'AI & chat commands', id: `${prefix}aimenu` },
                    { title: 'ðð¨ð°ð§ð¥ð¨ððððð§ð®', description: 'Media downloaders', id: `${prefix}downloadmenu` },
                    { title: 'ððð¢ð­ð¢ð§ð ððð§ð®', description: 'Media editing tools', id: `${prefix}editingmenu` },
                    { title: 'ðððððð­ð¬ððð§ð®', description: 'Text effect commands', id: `${prefix}effectsmenu` },
                    { title: 'ðð­ð¢ð¥ð¬ððð§ð®', description: 'Utility commands', id: `${prefix}utilsmenu` },
                    { title: 'ðð«ð¢ð¯ððð²ððð§ð®', description: 'Privacy commands', id: `${prefix}privacymenu` },
                ] },
        ];

        const device = await getDeviceMode();

        if (device === 'ios') {
            const iosMenuText =
                `â­ââ ã Má´É´á´ã\n` +
                `â \n` +
                `â ${greeting}, @${m.sender.split('@')[0].split(':')[0]}\n` +
                `â \n` +
                `â Bot: GESTON-MD\n` +
                `â Prefix: ${prefix}\n` +
                `â Mode: ${mode}\n` +
                `â \n` +
                `â â ð¾ð¤ð§ð ð¾ð¤ð¢ð¢ðð£ðð¨ â\n` +
                `â ${prefix}fullmenu â Display all commands\n` +
                `â ${prefix}dev â Send developer contact\n` +
                `â ${prefix}report â Report a bug to dev\n` +
                `â \n` +
                `â ðð£ðð¤ ð½ð¤ð©\n` +
                `â ${prefix}ping â Check bot speed\n` +
                `â ${prefix}settings â Show bot settings\n` +
                `â ${prefix}mode â Toggle bot mode\n` +
                `â ${prefix}uptime â Check bot uptime\n` +
                `â \n` +
                `â ð¾ðð©ððð¤ð§ð® ððð£ðªð¨\n` +
                `â ${prefix}generalmenu â General commands\n` +
                `â ${prefix}settingsmenu â Bot settings commands\n` +
                `â ${prefix}ownermenu â Owner only commands\n` +
                `â ${prefix}groupmenu â Group management\n` +
                `â ${prefix}aimenu â AI & chat commands\n` +
                `â ${prefix}downloadmenu â Media downloaders\n` +
                `â ${prefix}editingmenu â Media editing tools\n` +
                `â ${prefix}effectsmenu â Text effect commands\n` +
                `â ${prefix}utilsmenu â Utility commands\n` +
                `â ${prefix}privacymenu â Privacy commands\n` +
                `â°âââââââââââââââ\n` +
                `> Â©ðð¨ð°ðð«ðð ððð¬ð­ð¨ð§ ðððð¡`;
            await client.sendMessage(m.chat, {
                text: iosMenuText, mentions: [m.sender]
            });
            return;
        }

        try {
            const btnV2 = new ButtonV2(client);
            btnV2.setBody(menuText)
                .setFooter('> Â©ðð¨ð°ðð«ðð ððð¬ð­ð¨ð§ ðððð¡')
                .setThumbnail(pict)
                .addButton('ðð®ð¥ð¥ððð§ð®', `${prefix}fullmenu`)
                .addButton('ððð­ð­ð¢ð§ð ð¬', `${prefix}settings`)
                .addButton('ððð¯ðð¥ð¨ð©ðð«', `${prefix}dev`);
            await btnV2.send(m.chat, { userJid: client.user.id, mentions: [m.sender] });
        } catch {
            try {
                const msg = generateWAMessageFromContent(m.chat, proto.Message.fromObject({
                    interactiveMessage: {
                        body: { text: menuText },
                        footer: { text: '> Â©ðð¨ð°ðð«ðð ððð¬ð­ð¨ð§ ðððð¡' },
                        header: { hasMediaAttachment: false },
                        contextInfo: {
                            mentionedJid: [m.sender],
                            externalAdReply: {
                                title: `${botname}`,
                                body: `Yo, ${m.pushName}! Ready to fuck shit up?`,
                                mediaType: 1,
                                thumbnail: pict,
                                mediaUrl: '',
                                sourceUrl: 'https://github.com/xhclintohn/Geston-MD',
                                showAdAttribution: false,
                                renderLargerThumbnail: true }
                        },
                        nativeFlowMessage: {
                            messageVersion: 1,
                            buttons: [
                                {
                                    name: 'cta_url',
                                    buttonParamsJson: JSON.stringify({
                                        display_text: 'GitHub Repo',
                                        url: 'https://github.com/xhclintohn/Geston-MD',
                                        merchant_url: 'https://github.com/xhclintohn/Geston-MD'
                                    })
                                },
                                {
                                    name: 'single_select',
                                    buttonParamsJson: JSON.stringify({
                                        title: 'Browse Commands',
                                        sections: sections
                                    })
                                }
                            ]
                        }
                    }
                }), { userJid: client.user.id });
                if (!msg?.key?.id) throw new Error('null key');
                await client.relayMessage(m.chat, msg.message, { messageId: msg.key.id });
            } catch {
                await client.sendMessage(m.chat, {
                    image: pict,
                    caption: menuText + '\n> Â©ðð¨ð°ðð«ðð ððð¬ð­ð¨ð§ ðððð¡',
                    mentions: [m.sender],
                    contextInfo: {
                        externalAdReply: {
                            title: `${botname}`,
                            body: `Yo, ${m.pushName}! Ready to fuck shit up?`,
                            mediaType: 1,
                            thumbnail: pict,
                            mediaUrl: '',
                            sourceUrl: 'https://github.com/xhclintohn/Geston-MD',
                            showAdAttribution: false,
                            renderLargerThumbnail: true }
                    }
                });
                await client.sendMessage(m.chat, {
                    listMessage: {
                        title: 'ðððð ððððððð',
                        description: 'Select a category to view its commands.',
                        buttonText: 'Browse Commands',
                        listType: 1,
                        sections: sections.map(s => ({
                            title: s.title,
                            rows: s.rows.map(r => ({ title: r.title, description: r.description, rowId: r.id }))
                        })),
                        footer: '' } });
            }
        }

        const gestonPaths = [
            path.join(__dirname, 'geston'),
            path.join(process.cwd(), 'geston'),
            path.join(__dirname, '..', 'geston')
        ];
        let audioFolder = null;
        for (const folderPath of gestonPaths) {
            if (fs.existsSync(folderPath)) { audioFolder = folderPath; break; }
        }
        if (!audioFolder) return;
        const menuFiles = ['menu1.mp3', 'menu2.mp3', 'menu3.mp3', 'menu4.mp3'];
        const possibleFiles = menuFiles.map(f => path.join(audioFolder, f)).filter(f => fs.existsSync(f));
        if (possibleFiles.length === 0) return;
        const randomFile = possibleFiles[Math.floor(Math.random() * possibleFiles.length)];
        await new Promise(resolve => setTimeout(resolve, 500));
        try {
            const audioBuffer = fs.readFileSync(randomFile);
            await client.sendMessage(m.chat, { audio: audioBuffer, ptt: true, mimetype: 'audio/mpeg', fileName: 'geston-menu.m4a' });
        } catch {
            await client.sendMessage(m.chat, { audio: { url: randomFile }, ptt: true, mimetype: 'audio/mpeg', fileName: 'geston-menu.m4a' });
        }
    } };
