# Troubleshooting

Short fixes for common problems in web development and on Windows.

## React

### `react-scripts` is not recognized

The packages of the project are not installed.

1. Open `package.json` and search for `react-scripts`.
2. If it is there, run `npm install`.
3. If it is not there, run `npm install react-scripts`.

- [react-scripts is not recognized](https://stackoverflow.com/questions/47928735/react-scripts-is-not-recognized-as-an-internal-or-external-command) - Answers on Stack Overflow.

## VS Code

### Unknown at rule `@tailwind`

VS Code reads the file as plain CSS. Install the Tailwind CSS IntelliSense extension, then add this to `settings.json`:

```json
{
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

- [Tailwind CSS Editor Setup](https://tailwindcss.com/docs/editor-setup) - Official guide for editors.

### Error loading webview: could not register service workers

The cache of VS Code is damaged.

1. Close all VS Code windows.
2. Open the folder `%APPDATA%\Code`.
3. Delete the contents of `Cache`, `CachedData` and `Code Cache`.
4. Start VS Code again.

- [Error loading webview](https://stackoverflow.com/questions/67698176/error-loading-webview-error-could-not-register-service-workers-typeerror-fai) - Answers on Stack Overflow.

## Databases

### XAMPP: MySQL shutdown unexpectedly

Stop MySQL and make a copy of the full `mysql/data` folder before you start. Do these steps in the XAMPP folder:

1. Rename `mysql/data` to `mysql/data_old`.
2. Copy the folder `mysql/backup`, and name the copy `mysql/data`.
3. Copy your own database folders from `mysql/data_old` to `mysql/data`. Do not copy `mysql`, `performance_schema` and `phpmyadmin`.
4. Copy the file `mysql/data_old/ibdata1` to `mysql/data`. Your InnoDB tables need this file.
5. Start MySQL from the XAMPP control panel.

Keep `mysql/data_old` until you see that all your data is there.

- [MySQL shutdown unexpectedly](https://stackoverflow.com/questions/18022809/how-can-i-solve-error-mysql-shutdown-unexpectedly) - Answers on Stack Overflow.

### MySQL error 2003: cannot connect to server on localhost

The MySQL server does not run, or it uses a different port.

1. Press `Windows + R`, type `services.msc`, and press Enter.
2. Find the MySQL service and start it.
3. Connect again with `mysql -u root -p`.

- [Can't connect to MySQL server](https://dev.mysql.com/doc/refman/8.4/en/can-not-connect-to-server.html) - Official MySQL manual.

### MongoDB Atlas: Compass or your app cannot connect

Atlas accepts connections only from the IP addresses in its access list.

1. Open your project in Atlas, then open the IP access list in the network access settings.
2. Add your current IP address.
3. Try to connect again.

Do not add `0.0.0.0/0`. It opens the database to every IP address.

- [Atlas IP Access List](https://www.mongodb.com/docs/atlas/security/ip-access-list/) - Official MongoDB guide.

## Windows

Open the Command Prompt as administrator for these commands.

### Make a battery report

```bat
powercfg /batteryreport /output "%USERPROFILE%\battery-report.html"
```

Open the file in a browser. Compare the design capacity with the full charge capacity.

- [Powercfg Options](https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options) - Official Microsoft reference.

### Test the memory

Save your work first, because the test needs a restart.

```bat
mdsched.exe
```

### Check a disk for errors

This command only scans the disk:

```bat
chkdsk C: /scan
```

This command repairs errors. Windows can ask to do this at the next restart. Make a backup first.

```bat
chkdsk C: /f
```

- [chkdsk](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk) - Official Microsoft reference.

### Restart into the BIOS

Save your work first, because the computer restarts immediately.

```bat
shutdown /r /fw /t 0
```

- [shutdown](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/shutdown) - Official Microsoft reference.

[Back to contents](../README.md)
