#requires -Version 7
param(
    [ValidateRange(1, 2147483)][int]$TimeoutSec = 10800,
    [switch]$Smoke,
    [switch]$Supervisor
)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot/..
if (!$Supervisor) {
    $mode = if ($Smoke) { "-Smoke" } else { "" }
    $log = "balance-$([guid]::NewGuid()).log"
    Write-Host "Output: $log and $log.err.log"
    return Start-Process pwsh -WindowStyle Hidden -PassThru -RedirectStandardOutput $log `
        -RedirectStandardError "$log.err.log" -ArgumentList @(
            '-NoProfile', '-NonInteractive', '-File', 'scripts/balance.ps1', '-Supervisor', '-TimeoutSec', $TimeoutSec, $mode
        )
}

if ($Smoke) {
    $env:BALANCE_COUNTRY = 'tavara'
    $env:BALANCE_SEEDS = '1-1'
    $env:BALANCE_PLAYERS = 'Does nothing'
    $env:BALANCE_OUT = 'balance-results-smoke.md'
}
# A Windows job tracks descendants even if an intermediate process exits.
Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class Batch {
    [DllImport("kernel32", SetLastError=true)] public static extern IntPtr CreateJobObject(IntPtr security, string name);
    [DllImport("kernel32", SetLastError=true)] public static extern bool AssignProcessToJobObject(IntPtr job, IntPtr process);
    [DllImport("kernel32", SetLastError=true)] public static extern bool TerminateJobObject(IntPtr job, uint code);
    [DllImport("kernel32")] public static extern bool CloseHandle(IntPtr handle);
}
"@
# Share the original machine-wide heavy-run mutex with older checkouts.
$mutex = [Threading.Mutex]::new($false, 'Global\claude-heavy-run')
try { $held = $mutex.WaitOne(0) }
catch [Threading.AbandonedMutexException] { $held = $true }
if (!$held) { throw 'Another heavy run is active. Retry after it finishes.' }
$job = [Batch]::CreateJobObject([IntPtr]::Zero, $null)
try {
    if (!$job) { throw 'Cannot create the balance job.' }
    # Hold cmd at its input prompt until all future children belong to the job.
    $start = [Diagnostics.ProcessStartInfo]::new('cmd.exe', '/d /q')
    $start.RedirectStandardInput = $true
    $worker = [Diagnostics.Process]::Start($start)
    if (![Batch]::AssignProcessToJobObject($job, $worker.Handle)) {
        $worker.Kill()
        throw 'Cannot isolate balance workers.'
    }
    $worker.StandardInput.WriteLine('call npm.cmd run balance')
    $worker.StandardInput.WriteLine('exit %errorlevel%')
    $worker.StandardInput.Close()
    if (!$worker.WaitForExit($TimeoutSec * 1000)) {
        throw "Balance run exceeded $TimeoutSec seconds."
    }
    exit $worker.ExitCode
} finally {
    if ($job) {
        if (![Batch]::TerminateJobObject($job, 1)) { throw 'Balance job cleanup failed.' }
        [void][Batch]::CloseHandle($job)
    }
    $mutex.ReleaseMutex()
    $mutex.Dispose()
}
