@echo off
setlocal DisableDelayedExpansion
set "TFGU_SELF=%~f0"
set "TFGU_MODE=%~1"
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoLogo -NoProfile -NonInteractive -Command "$s=[IO.File]::ReadAllText($env:TFGU_SELF); & ([ScriptBlock]::Create($s.Substring($s.IndexOf('#TFG_'+'CODE_START'))))"
set "result=%ERRORLEVEL%"
if /i not "%~2"=="quiet" pause
exit /b %result%
#TFG_CODE_START
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2
if ([Console]::IsOutputRedirected) { [Console]::OutputEncoding = New-Object Text.UTF8Encoding($false) }
Add-Type -AssemblyName System.IO.Compression
$clientDir = [IO.Path]::GetDirectoryName($env:TFGU_SELF)
$defaultUrl = 'https://github.com/rerit33/TFG-Updates/releases/latest/download/TFG-update.json'
$publicKey = 'BgIAAACkAABSU0ExAAwAAAEAAQBBrOU5CBnDwQhFIs1vh6Ip7qFBqpL6sliYwtrtfoi6WXgDwbFw9ABZ+bbB17w9APA9KUgoxsCUsZgq8HpXcVKKa6BNJ87yRXdnCRmKaYiQ3HG3xN2m5pyx2BFZNXXot634hgDpSMLK4U7vhzr9CVQvkAM+WltZziL0H+991UqgllplVL6KIsJwaITOmpb6iB01LrS6UC3HwHDvy/gsqjott693Gilhz76PhwR+nFQhYAzVoA6+Fv1f07KfJkTH5RCCvybjnBxMz6n/psSDZgZKTM7I4KpsILPky88NqKDCbt2DoAenrw4+ryEc2AaQTgGyGSc+YB435Js1jqk3lbdrSfYUhp0oOMVWE6JUjqW/lJEkUUHHjz/d+FCF5RkAYlu3SN7KvhUJAnBuxL0zLoMT9nos7VT3o84IdZcifGYWQQOfah5lo2LH4trYe4z1L3FezD3QRISmnKvRAIxr5UbeQO8s2wvJVk2HiCm8s/n0ERCMooHzGjFSxr/WkL5LLMU='
$embedded = '{"data":"eyJmb3JtYXQiOiJURkctVHJhbnNwb3J0LzEiLCJiYXNlIjoiMC4xMy4yMSIsInZlcnNpb24iOiIxLjAuMCIsImxlZ2FjeSI6eyJjb25maWcvcmVsaWFibGVfcmVtb3Zlci9pbW1lcnNpdmVfdmVoaWNsZXMuanNvbiI6WyI3YTQ2YzhjNDYzM2JmYTgzYmVjNWNmODNmZWRkNGU2YTE4OGRmMmU3ZDNlMjk3NTQ1ODVlZTBmM2Q0MWMyZDA4Il0sImt1YmVqcy9zZXJ2ZXJfc2NyaXB0cy9pbW1lcnNpdmVfdmVoaWNsZXMvdGZnX3RyYW5zcG9ydF9leHRyYS5qcyI6WyIzZDExNTgyMzYxNTE3MDM3ODFhNjZkOTBhNDVjMGFjOTQxMDJiNzdjMzE0YzlhNGZmYWIxZDcwOTg4NWYyYTU0Il19LCJhcmNoaXZlIjoiVUVzREJCUUFBQUFJQUR3S2xsMXpNME1wK1FFQUFNa0lBQUF2QUFBQVkyOXVabWxuTDNKbGJHbGhZbXhsWDNKbGJXOTJaWEl2YVcxdFpYSnphWFpsWDNabGFHbGpiR1Z6TG1wemIyNk5sczJPbkRBTXg4OHpUMUZ4cnRCV2N4aHBYMlcxUWs0d0VFMFNJOGVaajFaOTk1clpTenRsUEJ5UXdQN2grQjlzaDQvOTd0ZCt0MnZBUzZEY3ZIOXJHQk9kc2ZtK1dJTmdLbXI4MElkZGs2Uzg2MFhERUh5QU9JTS90V1ZtdUhuSW5ZdjZlSC9ySlZoeEN6ZEd1bXpoR1BzdDJBMmpIUkNnazhxTTBoMk9GcFlTZVFiQnJrd2E4bkRzSmt2Ty8vak1kRFZlNkRuRWFQakhtcG44Q1NWQ3pYNUNObGpCSWlHUGlmb2E4WWNCdWhvanl1SDQ5bWFLK1J2ckVveWIwRVh2YlR1NU9XNmhHUG9YdEEvc2F4Q0xvSGxHdmdTMmRPTjFqbFRDR1lzQkRmVW5ocVMzMW5JTDlHcERwbHZQVUdQdzFtb0pCYUpVWjZXZFRGRzVpclVBK2RsVkViTys1bEJFaDRZQlJOQUs5RGF4bEtoRmFMbGpLV1FsNHFDZ0J4WU8vV2hwWnVvdHpjVXpYa3dnUVl6QXFXeFo3RjZnUTBXcm0zVTgyZXFkRGkwaDlwTTFZemdSTHh0cFphTkRxRXdPbU1NL254U3FVQ0paYXJ1dDg4alFZK2NvT1FlM0Y1UU9vcTk1K1lUNzZ0UjdNSnRZQytRd01nMmlKSEZwQmE2aFk2S2hLMkhNVDdHSXdCbjVEblZ4SS9aNEhobHMyb1k5OUhaN21SQ2p3L3o0RGR1UWkzQk5tR1hOV3hCVzdUMTY0alhIR2FmZ0k2NjVNSThocjNwMDg5Zk12bXBucDlXazlaZGd6YTV0T3VzQmg2dXBYWGhONE5KdGV0eWRIMmRNTzBIdUhkR3Awelo3NXRKNno5aW83M08vKzczLzNQOEJVRXNEQkJRQUFBQUlBSWdFbGwyQTY0WUt4UUFBQUljQ0FBQTFBQUFBYTNWaVpXcHpMMkZ6YzJWMGN5OTBabWN2YkdGdVp5OWxibDkxY3k5MFptZGZkSEpoYm5Od2IzSjBYMlY0ZEhKaExtcHpiMjZOa0QwUGdqQVVSV2Y1RlEyem11QkM0Z2grTFRvUjE2WmdxUTNRMXRkaWdzYi9MaTNvMm00bk56Mjl1ZThkTFdKdFNOVXdrTDFhQSszNDJ0UU1HeUJDS3drR2QxV1NidUl0aXMvNXl0TFNhOVFtU2Exd0tFWWg0TDNvR2FQR0dwZUpBaXE0YmloZ015aUtTOWZsQWxTTUFjb0NQbUNrbFVDdGVaeklyOUJPVVpCZ25mMk1mcW1TNHRGVDdkYmxQL1pyZHdKcXNNN0pRVWlQN3FTZVdod0ZkRWpnTHlsY3k0eCtxZVNxSmNJZExwc3hjQTIrd1lDZlJQeFhvUjBNNkRvRzBTZjZBbEJMQXdRVUFBQUFDQUNJQkpaZFZlSzMrK0VBQUFDUkFnQUFOUUFBQUd0MVltVnFjeTloYzNObGRITXZkR1puTDJ4aGJtY3ZjblZmY25VdmRHWm5YM1J5WVc1emNHOXlkRjlsZUhSeVlTNXFjMjl1alpCQmlzSXdGRURYMDFPVXJsWFFUY0dsTXFNYlhYVWZZbzJab2szaVR5cFVFUVJQTUhlWUF3aHVCTkc1d3ZkR1kxSmRKN3ZISnkrUC8zZlJSNklOelpjY1pLVTZ3TXFpWXhhY0dLQkNLd21HbEhrMzdTWDlPSmtNMjVaYVhtTmh1cWtWdnJLbkVQQmVWSnd6WTQxcFF3R0pRaThaRUZNclJtYXU1UVp4OWh6RWc0QVBPRjFKWU5ZY05lUlhXS2tZU0xETzV3djlVaTdGdW1MYWJUZDhzMS83cHFCcTY0d2RoSFIwS1hWVGNSVFFrRkJzcFhDVkYvcWxXYUZXVkxqRDRROWU4QSt2ZU1KYjZFcGtEalhaVUJmRjM4ZnhjY0F6M3ZFV04zdEcrK2dmVUVzREJCUUFBQUFJQUlnRWxsMmV2RFNoV1FBQUFJc0FBQUExQUFBQWEzVmlaV3B6TDJGemMyVjBjeTkwWm1jdmMzUmhZMnRmWjNKdmRYQnpMM1J5WVc1emNHOXlkRjlpYVhCc1lXNWxMbXB6YjI2cjV1SlV5a3hSc2xKUUtrbEx0eW9wU3N3ckxzZ3ZLb2xQeWl6SVNjeExWZElCeXBkVUZxU0NWQlNsNW1aYWxTU21nd1h6RW5QQmdzVWxpY25aNlVYNXBRVjZJSGs5b0RIeE9Jd0I2Z1JxeUMwcHhtSVBWeTBYQUZCTEF3UVVBQUFBQ0FDSUJKWmRzc2Q4L1ZzQUFBQ0VBQUFBTmdBQUFHdDFZbVZxY3k5aGMzTmxkSE12ZEdabkwzTjBZV05yWDJkeWIzVndjeTkwY21GdWMzQnZjblJmWTI5dWNYVmxjM1F1YW5OdmJxdm00bFRLVEZHeVVsQXFTVXUzS2lsS3pDc3V5QzhxaVUvT3p5c3NUUzB1VWRJQktpaXBMRWdGS1NsS3pjMjBLa2xNQnd2bUplYUNCWXRMRXBPejA0dnlTd3YwUVBKNlFIUGljWmtEMUFyVWtWdFNiQVVYNTZybEFnQlFTd01FRkFBQUFBZ0FpQVNXWGNML3NvcFpBQUFBZmdBQUFEUUFBQUJyZFdKbGFuTXZZWE56WlhSekwzUm1aeTl6ZEdGamExOW5jbTkxY0hNdmRISmhibk53YjNKMFgyTnZjMjF2Y3k1cWMyOXVxK2JpVk1wTVViSlNVQ3BKUzdjcUtVck1LeTdJTHlxSlQ4NHZ6czB2VnRJQlNwZFVGcVNDRkJTbDVtWmFsU1NtZ3dYekVuUEJnc1VsaWNuWjZVWDVwUVY2SUhrOW9DbngyRTBCYWdTcXp5MHB0b0tLY3RWeUFRQlFTd01FRkFBQUFBZ0FpQVNXWFovR1lTaGFBQUFBZ1FBQUFEVUFBQUJyZFdKbGFuTXZZWE56WlhSekwzUm1aeTl6ZEdGamExOW5jbTkxY0hNdmRISmhibk53YjNKMFgyVnRjR1Z5YjNJdWFuTnZicXZtNGxUS1RGR3lVbEFxU1V1M0tpbEt6Q3N1eUM4cWlVL05MVWd0eWk5UzBnSEtsMVFXcElKVUZLWG1abHFWSkthREJmTVNjOEdDeFNXSnlkbnBSZm1sQlhvZ2VUMmdNZkU0akFIcUJHcklMU20yZ2dsejFYSUJBRkJMQXdRVUFBQUFDQUNJQkpaZGpaZUFubDRBQUFDVEFBQUFPd0FBQUd0MVltVnFjeTloYzNObGRITXZkR1puTDNOMFlXTnJYMmR5YjNWd2N5OTBjbUZ1YzNCdmNuUmZabWx6YTJWeVgzUjVjR1ZmWWk1cWMyOXVxK2JpVk1wTVViSlNVQ3BKUzdjcUtVck1LeTdJTHlxSlQ4c3N6azR0aWkrcExFaU5UMUxTQWFvQ01VSHFpbEp6TTYxS0V0UEJnbm1KdVdEQjRwTEU1T3owb3Z6U0FqMlF2QjdRc0hpOGhnSDFBN1hsbGhSYm9VcHkxWElCQUZCTEF3UVVBQUFBQ0FDSUJKWmRTU0RKRVZZQUFBQjRBQUFBTWdBQUFHdDFZbVZxY3k5aGMzTmxkSE12ZEdabkwzTjBZV05yWDJkeWIzVndjeTkwY21GdWMzQnZjblJmWm5ReE55NXFjMjl1cStiaVZNcE1VYkpTVUNwSlM3Y3FLVXJNS3k3SUx5cUpUeXN4TkZmU0FVcVdWQmFrZ3FTTFVuTXpyVW9TMDhHQ2VZbTVZTUhpa3NUazdQU2kvTklDUFpDOEh0Q01lR3htQUxVQlZlZVdGRnVCeGJocXVRQlFTd01FRkFBQUFBZ0FpQVNXWFFHZmJmWlpBQUFBZmdBQUFEUUFBQUJyZFdKbGFuTXZZWE56WlhSekwzUm1aeTl6ZEdGamExOW5jbTkxY0hNdmRISmhibk53YjNKMFgyZGhiRzl5WlM1cWMyOXVxK2JpVk1wTVViSlNVQ3BKUzdjcUtVck1LeTdJTHlxSlQwL015UzlLVmRJQlNwZFVGcVNDRkJTbDVtWmFsU1NtZ3dYekVuUEJnc1VsaWNuWjZVWDVwUVY2SUhrOW9DbngyRTBCYWdTcXp5MHB0b0tLY3RWeUFRQlFTd01FRkFBQUFBZ0FpQVNXWFJROWdEbFhBQUFBZXdBQUFETUFBQUJyZFdKbGFuTXZZWE56WlhSekwzUm1aeTl6ZEdGamExOW5jbTkxY0hNdmRISmhibk53YjNKMFgyaGhjbkI1TG1wemIyNnI1dUpVeWt4UnNsSlFLa2xMdHlvcFNzd3JMc2d2S29uUFNDd3FxRlRTQWNxV1ZCYWtndVNMVW5NenJVb1MwOEdDZVltNVlNSGlrc1RrN1BTaS9OSUNQWkM4SHRDUWVLeUdBUFVCbGVlV0ZGdEJCTGxxdVFCUVN3TUVGQUFBQUFnQWlBU1dYZEJ4eVQxZkFBQUFrd0FBQURzQUFBQnJkV0psYW5NdllYTnpaWFJ6TDNSbVp5OXpkR0ZqYTE5bmNtOTFjSE12ZEhKaGJuTndiM0owWDJoaGNuQjVYMlJ5ZVY5MllXNHVhbk52Ym4yTU93NkFJQkFGYXptRm9UWWNZQzlETm9KSURKOHNxd2t4M2wyZ3M3RjlNL051TVVsdkpNeVNOd2RNR0V0T3hIcEh5bFVicXZyQ0tKZG1jYzIyZTJTREIwWTN4b2hoaklWeFBSeWxNNnZPVlR2VHYyZXRiMW5nQWw4b0h2RUNVRXNEQkJRQUFBQUlBSWdFbGwyR1diNTJXZ0FBQUlFQUFBQTFBQUFBYTNWaVpXcHpMMkZ6YzJWMGN5OTBabWN2YzNSaFkydGZaM0p2ZFhCekwzUnlZVzV6Y0c5eWRGOW9iM0pwZW05dUxtcHpiMjZyNXVKVXlreFJzbEpRS2tsTHR5b3BTc3dyTHNndktvblB5Qy9Lck1yUFU5SUJ5cGRVRnFTQ1ZCU2w1bVphbFNTbWd3WHpFblBCZ3NVbGljblo2VVg1cFFWNklIazlvREh4T0l3QjZnUnF5QzBwdG9JSmM5VnlBUUJRU3dNRUZBQUFBQWdBaUFTV1hWNUo5N3RYQUFBQWV3QUFBRE1BQUFCcmRXSmxhbk12WVhOelpYUnpMM1JtWnk5emRHRmphMTluY205MWNITXZkSEpoYm5Od2IzSjBYMjFqTVRjeUxtcHpiMjZyNXVKVXlreFJzbEpRS2tsTHR5b3BTc3dyTHNndktvblBUVFkwTjFMU0FjcVdWQmFrZ3VTTFVuTXpyVW9TMDhHQ2VZbTVZTUhpa3NUazdQU2kvTklDUFpDOEh0Q1FlS3lHQVBVQmxlZVdGRnRCQkxscXVRQlFTd01FRkFBQUFBZ0FpQVNXWFgwR2V1NVpBQUFBZmdBQUFEUUFBQUJyZFdKbGFuTXZZWE56WlhSekwzUm1aeTl6ZEdGamExOW5jbTkxY0hNdmRISmhibk53YjNKMFgyNTFaMmRsZEM1cWMyOXVxK2JpVk1wTVViSlNVQ3BKUzdjcUtVck1LeTdJTHlxSnp5dE5UMDh0VWRJQlNwZFVGcVNDRkJTbDVtWmFsU1NtZ3dYekVuUEJnc1VsaWNuWjZVWDVwUVY2SUhrOW9DbngyRTBCYWdTcXp5MHB0b0tLY3RWeUFRQlFTd01FRkFBQUFBZ0FQQXFXWFQxTnFjUjREd0FBZTZBQUFEOEFBQUJyZFdKbGFuTXZjMlZ5ZG1WeVgzTmpjbWx3ZEhNdmFXMXRaWEp6YVhabFgzWmxhR2xqYkdWekwzUm1aMTkwY21GdWMzQnZjblJmWlhoMGNtRXVhblB0WFYxem8wWVdmZmV2b0NZUDh0UTZzaVI3eG81VDJhcXQ3RXd5dFp2YWg4d21EMU11cWdVdHhCcG90Z0Y1bEszODk3MzlBUWhvTFBveTlzeklVbW9pR1RpM0craSs1OTdUVFhOKzdxUThaRHpNdHpmT3R4ZXpreGRGUnAwczU2R1h2L2orNU9UODNIbFBPU2R2UXg2VG56Z05uTmwwZmpGZHpNK2NkM0ZNZVJadXFQTWJYWWRlUkRObjhXbzZnLzhFNmczeDFrNUt3aVIzYUpMenJiTm1rWjg1SDhLY3hzNjd2NTg1NzkvKzZQaGJldWJBSVRUZ0pLZSs0NFhjSzhMY3lXaWVoMGx3S3kzOWc5TFV5ZGRRS3hKVEp5ZkxpRG9yeHAyTktoVzJCSmxERXQrNVovd3VXN1BVWVVXZUZuazJQZkZZa3VWT3ZncCsxN3ZlZk13NXlad2ZuQThuRG56K0ovOHZQbEJPVWdRQnphc3RZUGJHbWNSNWRxTjJUTTZxWFJ2Q1E1TEFIbTJtL0h4NElRNWYwb2l6VlI2em5QRnNxc0R1TWlyb2l6UG5oZjVlWE4yZURZVjZXNUlJcVA2MmdjSmwzUXFvL3JhQkxpUGkzYWthcXg5V1lNN3VaWjNMSDFibnU0WUd0M1U1OVlVRjlXV0ZaMmxLdWNBeVRwTEE5bklIbk5KRVhUVDF3d1pNb1V1UXlHL0FyNGZEMDRLbmtXd24xUytiMHB1WHpLTGNYTFd3TFkwaWRtOVo2UDBhdXJSQWx6K3N3VzZXTXA0M1RGalV2YXIwVHZXdmJ5djBqaUh3WG1HV1UzN2puTklOT0tVekIxcm5TK2VIdis3NEFmR1JPNmVjZW1GS3MybVFlN1NZa2lKblVDNTRPN2QwTTZjVGNDdzM0RThTV1grWEN0L2lUcHkvQ0xNZlpyZlRMSTNDL0hReW5iejhNTDk5MlNoQ2ZLYkNGYjVMaEtjNjdld1VuMG4zbkplVXV1R0ZTNU1nVE9qa3pKbDg0M0VLcnZObVF5S28yaHJjSVBoaHNlUDFSK2NiOEpJQnZRa2lrbVdUTTNNUkN6aE1udUdOOXIzWmViUVIrSHJIa3VSdzBVSmE3cWt0cHhFVW5aMkhDVGpFaHdwUVI2ODQrTy9xYUdkeStkRVJKd2ovMkdvVmVpR0pVdkEwMHpVbGZoUUc2MXdjYzFHaE02Q3BKTWpPNFFiU2FHSzZtdUpLdm8ySzBNOU81ZGVVclU0bjZoU0FUTURhZlA1cThkSmN6UnFRcjd5YjhoN09iK0hIeEFXV0F2VDE2OHVYUFRmeFg0cHZUdFY5Tnh6MDV0LzU2VS92ZnlQZy9MUHBiei8vN1VQMXh6OS9NeDN2RjhDSElVdE81NHZaekxCZjN5dFo0TUprZ1BqK0wwVGNOUks5UzFic05PY0ZmZmw5ZGR5Zjh0ZWZaMzBrNktZc0NqMzZTRnlvakhjWjVtSm00U2xMR3cxYVJWam91SHV3Y1hRZUIrMDhlZ3BURlk0MmJrYVRqUEdqajNrc0h4T1FpSEdUYzFFN2tNNUZnWkZ4YXdXMmo5SkxLQ3JrMVdCMHlGdmlrU0Z2Q1Vka0dCcnFFMzZucTI4WmVtb0Rwb2pab254TWhsTkIyNEcrUmJYdjF1UXVGR0RwYlZ4RThURzA3YVRSMml5S0IrN2EwRWJkdnhzT3htWVpHdDVzcFJibG9ySU1qY1ZsR1JyOHJGSUVSZS9nRW1JSWNzTEx6OFR6MTAvSTg1ZkhKT0ZwQ1h3VlpuZVV1L2syQmQ0ejhIaGpQNUxPR3phUXJONjJZVS91TFFzb2ptL2FRRk45eXd5UzhWdFdFTVRmdElDbDc2WVZESXMzTFl6ZzQ2WWhIQzAzYlhUWjJkNEdscVNiVnV3VndTWWVSZGxORXpqbWJ0cDRqZ1NlRndrUjdQYXF6ZEg5ZEdrdVlUN3I0V0lJREZxc1hpankxdUdDeDVLY3MyaEFXTkJtL3gxR0JqNk9JQm9Sb3piWnVhSll3em1MazNWVHpsSzR2ZFE2OWViRmNrbjVrYndIa1RmeFJkTXZSQjdRSi9KVmh5QzV1MTBFa3I0Tlp1d1p2R01FTjc1alBxWGF1VlVuTnNUSEdrOXMxOVp3NGpHZlhtM0xpb0U2eGhRWjF0WnM0b1FlWTdzbk9DUjM3Smd4OGNsQk0wSEtpc1NuZkhQOVlDb0hDWmRPWTJnTWtTSDFYZHVVTGk1VE9yMmR4VkJaNE9DWUpTRlVCMExPalhTeVJyOHZ3RDMwMDVGOFl4SWtKQXFMdUVrVm1zdkFhOFpob3ZlKzNwdittUXZ0cG9RTnM2cjJNVmJxelZnRU53VE11Z1Npa2EwZ25zdkwyVjdpVVdCb3hsdWFyN2NSbFNMOElHUXZaVW5DKy9TYzljc1h4bG15U1ROdW9DcTlCMGxVR28za3B4cHRUMHNWRnBWU2xtaDBNbGtaUUthUkZSNlJRSlpZYk9wWTRqRkpZNDNGYUw4bGVrU3lXWnJBcFprbEdpZi9sbWhzYWxuaTdaUEtFb2xLSjB1d1FvazI3MEZxbUxXendlR0djQmxwc3hyTjByODc3QWpFNVd4TEl2Y1lnWHlpQ09RWWJud1Y0VVovZ3Z4cG9vNVI4MkE2UnV3bndyUk1tR2JDSU9waFRJc3Y1cmhUNmlURkdFTTlLVEhHVkU5Q2pMbFNuUWpnWW1GdnBFTmxoenQ3NlVoRngyVDR5RTQ3N0xRSzVjeWhrSzRlamFIcUl1cUFIOXpVMGNNY1BVeWowS09IT1NnUDQ3SGt2MUF2MDdOUTVTNmtZeW5oU01WdEIyNHZ1ZFZnbE9aV3dkR2lXMjBCcWJyVkJoQ3lXd1hHNm02VkFZend0Z1BHS0c4VmZJVDBWdG5BYVc4VkhDZStWWENzK2xZWnNKZmZLaWhLZjZ2UU9OMnNnai9EU1J4UE8zU24yVkxNZlhRRFN2aVNmVHlBK09FWUxId2R3VUsvV3ZhcFlvWlJlcG5SQ2xLbzZ0b3lLVldZV3ZWSlZSaGJZN1NxdGkzSmViV3BLSXpScC9qc0pLc2pDUnlUeUdmSUMydkMwNjJCRGVSMkpCVklMREozTExIMmlhTkdvckpHaFVXbmpCcU96QmMxR3BFc0tpUTJVMVJvVEpwWUlqRTVvc0tPU0JDVkFWeDJxTEM0MUZCaHNYbWhRdHNuaFFxSHlnZ1ZGSmNPS3V3enpBVkZVMHdBdmUrQlBKc280SEtFckh4cEZ4SFVEeEg0ckZoRzFEVUZCdGRmWDNhNHVKaGQ0cUtBUWNqK0tFREVFSWNmQlhnc2kxbG1UQXJGRG5SS0tNQm9FVm1ETVJLeWdpSUZaQWtlSVI4clBGbzhWbkNVZEN5aGVPRll3bkd5c1liaVJHTUpIaVVaU3d0WXdWaUNzWEt4Qk9QRllnbkhTTVVTaUJTS0pSWXJFMHZ3Y3d3TUVyb3NJdUtHcng4NU5GaVh6K2J0Q3cxZUcwS0R0WVZZc0NFSjhZR2RYYjNlamtFeHlISVNKbkJtV1gzTXB3c1BwQjVudVFhQXVQdjNqUG5RMjJsT29xRVBFOWFSd1NaTXRoRjQ5NGp4MEtkRDhVK3RFdno4aGNVSGE3aGFmN0RFcEJPb1BWaWxRS0V4S2JkR292TXhqVGQ1TWhzOE91blhlTnh6amlVYXU1QmxWWHVNNktDeEtJMm1PbXVFNkZDVmk5S1ZkdEdZUEx6RTQvUWxqVWFxRmhyZG9Yc2JNRkwwME9neGVvMDJnUlFpeXBacWlzY1AvWUdPckVpV2xNVDdacmtkWTQ1anpIRjRNVWZtc2NJMHQwMXVIeHh2dE51TVJMc0JVNlM1ai9QTjZJVG00STJxd2QvU0ZSNk1MMnFmdGZKR0pQYStrblhLZXUvY2t2cHA2TjBWNlhITnNpOTAyUk9JWjczRnhjelE3ZlVlZE1mWGVOVmxOaVFBWkR0ck9QQU9MSzRBOVdrV3oyZUxZenh4akNlZVdUd0JFWGEwbUwwMnVCYTlCKzFhTk41ZDBTelhTVmFsWkJ5RVQ3bnNjd2g3NXlEdEhlRTBGOWhaMm16SFVqMjNxQkZ5ZEljeXphYjE0VndtV24wVHBqajB6dk9JSlVGemFOUnVNTFlPV3ByTHF5bkpxRzhXR0M2MFFFK1N1bG9jNTBpcFQ3L24yQlNSQnp3VG1sYTJxZmFodlVkbFFTcHE0cDFPS2EyVmxvZlZ0WDVibmhJMTk2aFUvZmdoaXV5RDZBeCtSSHRGdG40VEdTV1ZOdnF3UE5sdjR4NzZuVHFQUTF1RnJEZEUyM0dVcmNCbmQ1NXA1ZERYdFRQZDQvb2ZmUExSNEsvdElydU9INCtaKzJybWNqa1BaNzdvOGFRaWpUZVRFR2ZlSGMzVjlCRTNuKzlmMGJvSE55YW9zL1BKbmFCdTVNU1ZxOFgxY3dqcVFyaHhpZWx4aHJyMzZXTUdPK2k2UTJkVGpSMDg2R0RHRGhrb01TSUhEamFZc01PR2RreklZWU16WnVTd3dTd1RWdEpkZWFtR2NGK3ZrYkwrUTRZcXpFYmkzY2NuTEpBUVRRSS9FQUd1ZjFyZ3F5SEV2WU9KSm5RYUpuZXRvczJrYXdRUEhrYzFvWWRFQ3lhY2VmVDFJQmhhVE1YVXRMamtRTTNBV1lLOHRKcTVFaS9xOU1MTlRSWUQxN2k1OEVkQkVSR0lleUJzMHZ5cDRkbWErT3hlazNocHBaZlBUQkhSL1JxZ01mVjFHaU5PSFpvSUJhY3RjaUJ0bU1YTEloTmUzUERxS1FqRzhvZjBIMFZqUmJTQkx1Q3Q1WXN0cXJQZFRYSjhybXBncW1TMXJyUzhKQmZnYUgwNm1MZXRKWmdlMnJ5OGVJeUU1b3RUV1QwSUQwd2FxOWlPVjFnRjJtWGtEak95b3NCWnlndVBJaElYQlYvQ0ZWc1BHR0kyby85VGlOaHlpUGMxNDRrSFBabzA4Y095SG9VWEwyblNWNjg2ZXh2OGtzUkx4dll6bHhrZFE1VTVhNmxYdytIMXk2WDJNbCtQQVI3R0dVdXNNMGFGdmljOFZSeGtseXNxZE1yQWpYQlR6SEFRVkNTRUtPSHhvaUplMWs4VnRONVdZSHdpc2RmN0dxUTRjeHBvOTBUajNrY1c5d2hxOHc0eDFBTGY2R2NReEFqYzAydHNqelB1OTZWSmJLdDhmbVVnSkxFWnpVY0NiSmoyTk13eFNQREErZFZHN0xBc3lnanRKb3dINFliNlJ5WjlDdjRpekgxd0RtcUFicStBWlpoRDBDOHVtV1Q3ZFd0ZVFmOWc0ZjVCeC80RVlQK3pXQWFYK1dpampFSVNHalBLT0FULzNFY1pSUWVHanVQZHRielpLQzhtRFFxUGNFRFBXWFNtOUJoRzhPVXduR243L3RjRTF3Y3ZXWlFqNSswMDMxajA1Q3o4K3FuZitGc2tzclVWbk5QMnpEdHorelUzMllhZHN0bCtkM3RRcmJVNzhXVG5QZFpTMHhGc3RkTjZSZENzeFJSSlp0bWFySG9ubXVnaklTa0phQ244c0VES09DMUt5b0JBN28yOFZVbE1Ia2tTTVhPZHdPM283Uzh5UDRCWWZtSjQzeGh3NVFqYWVYWDErdW45L3ZWVGowTVVVVVR6aTZ2WkRQS0cwQi9SZVZxV2RQZTVtSDNWM1VmWXo5WVFScnZxOUhia3dVWExVVWVVeURFOUl6bVlyWmRSVnBFQkhweFB5dTU5KzlmVHFaa1VWNS9CejE4Kzhhdmw0cGg1VURSNEZuRkxMcTVja281b3NDWnpaYXVkZjlXdHRxdWJYSGY5YnUzZVJ5dlNhbG14YXVHQnp5QkVQL2tiaWxmNVdyS2FhMXFIQ1AxTzRxYlZPZ0k1aU1CNVlRNkRlNXVnd2NlT21NUyt1SDZNYVFWNzJ1WGxFN2ZMbkswS2xhMS9taFpaMjZ2cC9DRGE0dDcyMW5DVFZzNVFEdUY4VG1mNFdWWmljMzIrZFNHM2FMVTcrYVQxN3Y1Uks3TnBHNk5XYUt0dFlGZHFxeXlNV0xHdHRERnk1YmJLektnVjNDb3I2SlhjU2d2alZuUXJyZUJYZHFzdDRGZDRLMjJNWHVtdE5EUm14YmZTeHBpVjMwb2I0MWFBSzYxZ1Y0SXI4U05XaEN0TmpGa1pyclJ4d0F2QmRIWC96ck1BL1VPVmdnSGhMd3FKMFNxLzhSbGN1ZkVEa0VKSitkTDA5ejJwN2FQcU1DZTMzNStjL0VyNWh2STNvdFZrWmJOUkxheHVXOUJVZnRmdDVvMW9KNUFqTVA2R2VPdlRtUGswYWpaQ3VXbGFzbXAxSk5SVkhLZjJsbzE1dHlucit2MEozK0pmczJKQTQ5bnBSRnhydUJWamFoZXVITFZabUh5cGV3dGNybnJqV2ZzTVlwS1d0ZGMzZUtlcTRyczJvdDRySDBYdWhxNURUejBPV0VjVmsyOTJKZ25wdjlRSXJmNGpLWUtBNXZXK01MdWozTTIzS1hXWE94R0wyaHVRaUtuNTNmTFA2bFZJK3U5Nk9YSzlvYjBpYlhtWVdxQ3VQS2hjamtiLzNaMEZMUEczNWpPWFNXUFdOMEd0R29tWm1OSDZtcmtreitIbXhlSytOeS9mWHEyOHIyU1R4Tks1RXEzNDBMU3NSSjJIbVBlM00rZjZZc2tXRFVIcW00L1E3c0VuT1ZuNEIzVjRBVTNFSVJHbnhOODY4b0VBSjE5VEIyNUNFQ1lrY2dMT2lqUTdjOTYrLzNaKzVaREVkMzc1RVg0dHBpZnYzLzZvdTRaUGN0THVzT3JLaXU3eUs1UnoybTVkNnlLUVp3RGxiZDAxSlp0dDg1YTBnSzEyYUkydlc2b2xjS2ROV3lKM1c3OGxWUGNUUkpGbFQ3SXRzTzV6bGtqREhIM2M2ZTQyKytINDRWM05tY2loR0duZTFtSkwwQmMyRXNaak9UWXkwWk55SHpDM3A0ZGFWZTBoYjJDcWsrajEvd2RRU3dNRUZBQUFBQWdBSlFpV1haWi84cFJ4RGdBQXl0QUFBREFBQUFCcmRXSmxhbk12YzJWeWRtVnlYM05qY21sd2RITXZkR0ZqZWk5MFptZGZkSEpoYm5Od2IzSjBYM1JoWTNvdWFuUHRuVnVQMnpZV3g5L3pLWXowSVZNZ095UEo4bld4QzZSRjJnUm9VR0NUNW1FWEM0R1dPYlpnM1VwSmMwbTMzMzBQSlZ1V0xWS216RE9lc2FzQm1zN1kxcUhFLzQvMDRlRWhlWFBUaTVrWE1TOTluUGIrMWgrOGVwMGx0SmVrekhQVDEzOS85ZXJtcHZkdVB2ZFNMd3FKMy92NVM0OGtDUTFtUG1VOVJsMHZwc2wxNzh1U1h4RzVxOTRYOHVPL2UvY1JXODFvNkM1cEFpK1R4OTdjU3doY01iOSs5Wm15TzhyZTM5RXdUYTdYMTE5Ui9tZnZILy9zL2ZIcVZROStvTWhmdnZibzc1a1hCL0RPNWpXWFVaSlNoN0FnWXBSTmt4Z3VKNzRUVUo5UzU1N3hBbnYvMi8vVStsMUs0aWpNRGVXRmJZcStYcVF1emE3TFI3cDZrOTR1bkpTNDM2WXBJMkVTUnl4MUZsbm83RnAxUkdVNy90MmI3L01pK00rMWw5TGdZeGhuYVhMMXhucm9mWGNic1FXZHhqNllTVzZTbEZML3pkdGU1UjNtaFl2a1pzYmdYdmdiaTd6QWFmNUJ4NDBXOTh2OGl0Sis5ZWROL2hSd3gveVN1WE1mUlhNSENncFh1U1c3TENLQnA3amZGRjY5Vlg2YlAvbVpOMCt1OHY5ZFI3ZFhhNk5KNU04cHZ6ZUgrSDcwQ0FaTjIvNSs3emwvemRMOFFUL0M3L20xZVEwR0VWd1pPaXN2cEtubjhtcmt0L1BIejFuNFk4YWd5dEozUVJEOUdHVmhPalhld3FzL2VZeCtnbXVtcnorLy8vVHhOWC9wNDN6NldrSDIxMjgva09TSHpQZHArakg4Z1lCeGYyck0vbnhUdlUvWFkyN21wVmVtVlhueC9XL3AxYzlmdmhJL0F4YSt2dnRQK2ZzdlgvOWIrZGc4WTRRM2dLdWg4VDAwaVEyUW54UWdYVVlwNTJjK2M2Q0JoQlFBemV2R3RCYUlOTzRWNGdSTkpLNTF6Y0ZLQWxEVnVlV2FPekhjQWhlb3Z3L3J6Q2Z1eWltUnRUY21oTHlKQWEwMWdKSnowOWpIYzY4NHFJSXBtZCtSMElXaVhCODZHZDY5Z1B6dWtvUmVFaHdQc3QyM25oWGtQZFh3SWY0a2h0ZzBjb3JGd0RMdjFvZS9raVR6VTRkRlB1L25hNTFxNHBNWUQxOUJrUTBFOXc4VGJCOGdlSGdFd1hXYkc0TDVEWWs3YXdWNEphV1p0VTY3K2doSEV6K3lqS2NtL3QxdlgzNlZFUzhRdWhYMGZSM29oMVhvQ3loSnhySmtZdmMzbmJKbDNRZE1nMnYra2xOYWJXQll0d3ZlZHFlZ2JwUW1OL0RvZ1JkNm1SU29zVzR2dTFOcUVoZmV5cmJZcyttRWQ1VnZoWit0Z2Qra1JsOWdUa3h6UTU0OUlLNU9qNXFUbDF2c3FIdXgxT1g2dENKdWdFcmNnbGV3WTQ0MjBFMkNRQmU1amNtT3VoZEwzVWFpVnVBTmNidTZDYkVSb2VQbU91QmVMSEJjbmxhd2pWQmhpL3VXZ2ZxMXlnMTJ1TDFZM0xnOHJYQWJvK0kybS9RWll0L0d6V25BZG1qazIyOE5tMzU4Qmo1VGpBT25NYStTQk9yeDhBRDR1K0pKMTZJbE4zdFYwb0JsSFBtUE5GMCsralNrcDJIeWg5Lys5Zm5MTHBSY3hsWlFUblNHdGxhTlN2ZmJhSUJJSlRmWFVYbGVWTzRFWWtvbzJrQUpXS0ZDR1l4SEJrNzh1M0FEd1p4ZW5IQndnTXZtS0p5RUVSWHl4bzBCeUoxWm9XaCtQckUvZ1M4SUdyVkN6dFJCYmxCRGJrWFlaTHhoYmpTeEhnWWpYZXh5a3gxM0w1dTdYS1JXNEdsTnFOVEJTMVlKeHdVZWhQZ2xmMFByb1QvUjVhOXF1Y1B3WldOWTFhb1ZqVm96SFhVYXMyOGVvamNJMXZSbW1BLzVnM1o3ZjlBNmIzOXdNQnFlM2g4RUhWdEJxVFAvWWRvMUtKZFEvZkdBWUk1VE5pWTdQQzhBejQyWXJSalZtVEVSTUpvRnNUMUFqU2JtRmpzK0w0RFBYTWxXY09yTXFnamdKQ3Q3aE90YmNvdDZQdVVRbjgzaEFUYUJYUlU4ajBuNk9SN1F1Z002SGo1NTJtU2RVUzVvSzBSMTVtTE1jVDNGNWpHbXp0akVwWFJ0dEFQMWdrQmRhOXFLVloySkhBR3JnVGtrSmFtRHdmREJIbWlIS0xuSmp0TUw0alJYdEJXbFdqTTc0NTE4OHcrQ2ZQUDhydWFVTFB3eXQzeGdFS3BMYm1IUldlSk5leWNwOFVLZkprbkR2RTlBRmlIeFc4MzdDTXlxd0xzUDRyS1Y2M25uaFkrKzR5NzlpSG56RTgzbjFLTkxoVWI0YWVNZmxEM1FOU1VMM2piRERYNzl3UWgwUkFLd01QMlg0bEExQVoxWHpibEN1OVlWUC90Ym5WMGVYbGhaZmRUQi9kcm1Yd3JYc3lOd0xSSis2cmM2ZTBYKytjQXd0bC9aQmtLZldacnRBSHpKQUpZeTRlZUN0MERRNHdzb0U3Z05UTGR4YTdWRDhFVWpXT3FFbnhhdXpxQWZ3YU13NHBVejVIM0RNWWE2REpaV093UmZNb0tsVFBpNTR1b0VCcVpoMnBnNWFkeGVBM2Q3c3p0aHhBQytRMmtaQWtnRzdkbXJSWDBFWmhValArcURGb1EwY3lHeEo0ajlpTlp2Z2JqNHFlWVNXaTJqbmxRVWs4UXhMVVJlMXhZN1lpK1QyTFc4K0pubzZzd1NnZ29zTjlmUmVwbTBjbTN4ODlQVlVZMG4yN0hRNk1FYTY3SUs5dFJSVlVyMEVDQlZtLzg1VEtwZ1E2Q25KN1g0NFBMT2dYR0h5emVYY29Jb2pWamg4YnBUbjRhSkZySFBrZ0lDQ3VObnQ4dTgxMUVOMkR1b3lZZ2hKeWh0akhib0hrTDM3SERkU0l1ZkdLL09iR0NqVDdLRHhRWllqNWxqeC9FSWF1dDBUd0ZyUXhiZUMzY0lCSlB0ZHN1NWRwMHBJc3NVVEJIWjVuQ09TMnRocytQMUVua3R0TVhQcVZjbk5uRUpjM3hjWWd1YkhiR1hTR3loTFg2R3ZUcXhKRnZnNGdvR08xWVZXTVVhZUQxUFhuTzJ3TSs4VjRkMjBSK3VjS25sRmp0c0ZiQTlPMVM1c3ZncCtPcXMvajc3NWt6S0VNRmcvR0JidXJBV0pqdGNMeEhYUWx2OFBQeDJ3Sm9URTUxWXNOa2hlNm5JZ3JqNFdmbnF6UEpsQVRiKzJwR21WSUlPMkRNQlZyQTlXSzV0RzE3N1dsTmRnamhCek16QmNvWWNLQ2lNZHN5ZVA3T2lWSUpjM0ZiUTZreDNDYUM5RFoxYlVza1YxSjZnTFF4cXBoT01GWUFkdGdiV1Vra1ZSQWUyTXIyR21rNWdtb05ueURBczVEM1oraWlyTDFwanN1Z2pBcHZiNjNpOVVGNXpkVSsySkVxQWE3RGFKc01pME1yTmRiQmVLS3hjM0pNdG9SS3dtczljTEJGcExReDJ2RjRvcjRXOEoxdHhKU0NXZUE2NWowdGkrOXJFRmdZYmlMVVBEN2N1Q2RneVR5dWhZYUtabi9VOGtCYUt0aHBqYVhtczlUT3hXTHpDM2F3SERLb0hCSVI5YW1YVmxKelJjWHRHVlhJSisycU04alRzWjAwbk5HMzd0Q2U3YldBNTJlSXRBYXVCWlUrUVk2NWdzYVAxUW1ubDRwNXU5VllkMTl2UW9YZFFIUWx1Qkt1dzJWRjdvZFNXQ3A5dUVkZnVJY2Z2Wlp0T0JaV3NBbU1XNksrZG5RemdVUS82c3FtWEVqNEdFYnF6U2h4dm9jeTNGL2VqY0hHenNhcE84akx4U1d1STl3bW1Cd2lteHppektWOVhEZlVTc2FpeVIrb3A4QlVkQnRZcWwwQXRBUHRlREc2L3ZxUXJNSTBSTHFSZ3NLUDA0aWdGVmZFRHJ5MHc5VUlQSGdBejlscFliRUIxcUlacTdlUjJBYW9WbnRlZXdTRlErN1VOcDNkQnRZLzJDZVNzbHZFN3F1TVdpTEcxK3NaenJJOHBSTVlQdzBySXRRWGtWazliTkJETzl1U0hMU3IwcncyK2JDMWN0WVZSSmQ2bEd0SGFCZmJJWU5ZcGU5Ym5tU1pvZXpxalV0QlZ3cWN3bnJVb0hRRDQzV0VnQzAzMWcxb0xKUytnby9ROEtPVjY0bStFcFVScGtTUGtFQlpFakxMcHduY1lIKy9kVWViTTZSMEI0ZUVMQ2dqZS94dzhPNW5yN05lMmE5QVJGOXhCZmhHUUswR0dIOHBWYWdBa2puMFBaTnJjWE9pdGZKSUFRa2thK1ZEbGdlZGtJVndHYldEL296UjFsL0RuN3hsaDZUZG5sdCs2Um92WU0rL0k3cVNoVVNoNDFDbzdJelMwR3pHaTlRTmNkdHNFYnhBdVpXbVc3RFVDNlFqei9DQlhCUWsvQml6aGZQY0lWTW50K1pTM3dqdHZBYlhHcUFEeUpXSFFoOEd2VDgzNTdwMDBRTjVYR2ptcXpDelhJc29IT2EvbDhhcHgzbThLcHB4ZjBFS0pKZnlBc2F3L2IrUWMvdldBMm1EaFVQZ3ZaakRnNW9kOUNFam4vRHc0TTVLbWxEMGk4aTI1ZzlPRThTbzlzeUxqVm0wbk1hRi9JK3pPMi9zMDZKRVFjM2phV1JKRjN2QTNGcE9GOXhSYnd6SllXTmF6dElLODVJNStBZjFIcm9sLzhTMGhWeHgvcDdLaldrQVNBOGo4NkdLb2V3cmdKakF1SXlHQkFhMmdNZVFmUW13RThzS2IyNE44Rkt1eVUzU2oweUltVk1ZNG9kWVUvZ1JiNEJRVzc2L2RRcGM5UXRIS0p5VEx1WDJLcmNuTUZzNk1YQ1A4ZmN0a25ydXhNd1grNld1UEJBRU1IdmliTytGRnk3b1AySkY4Z3Ntb0NDZm1WaHFPQ1JzWGZWN1JDeGZ1ditPU0JHamNwU3ZNRmdzS2ZQcVV6SGVIbXJlUjUzTTBtOElxNVlmbldRSkdRTTQ0dWdlRjkrOUtEQU4vR3I0MmpSUEFkUzlqYS9uRHZkYVo3cFVjamxYZnpmdjRFNFMzV29DTlMxVUNIazJtZzg1NTQzVWRkUGFoM0NxUlc3bFVMZktIazZtaGM5QjJYUTJ0UE42dEhJV1p3M3I0L011cFNZOVo1RmZVR0w4RU5ZcG5rOG1oYzRKZlhRNnRUTld0SElXWnk1U2plRGFKSEdxRE0vWFdNYkVlQmlQOTFwR2J1VXc1aW1lVHlhRTBVbWlVWTZQSEI2bWJwWFdrNEZha3dreERxcXpxVjhxdVNFTjhrZFNQUGpkdHhjUVRxYnhGcmNnNlA1MUZVSUxPNy9nenBpcGRIeGpwUk56ck1xRk9aQkxxYkg0bmtsRGpxTHFxaUViWEZnVXlHZzF0VVdmOWpFQklqVE1PS2pweUs1Mk1lekx5U3BHcHFMT3NSS0NpeHZab0ZSVzVsY01xSHZSZTh0azFFb2FVK0R4QUZjVXhaVS9reHh5eGZFTlhWVjVKTWpkSVp4MW1YZFhqTTRBcjNvNmgwQzcvMm9wQ0ZjbjAxTmxhUTZEbjBhdTlLM3IyT3owUDZkbVg2cW16L1lTOXZ5RHFCTkZnK1hRRVAybXE0U3UxY2hEVmZ1U3JyY2E4RkhoTUZyblU5ek0vU21pcmthUTVmSUpnc0N3SDRjbUN3WmNwaEc0c1dGa0d6Rmp3WlVxaEh3cFdGZ00zam9JaHg2N2JYMGtYUUZIajZYeCtnWTRJY1JSbElmSGlLSjJJdUhHVUZoSml4bEU2R2JIaktPcENJc1pST2htUjR5aktLdUxPa2g3V1VUSlFrK3ZZTmlTRzc2Z2d6SktxTnlyVVdkS0xsQU5obGxTOWRhRE9rbDZrSEFpenBPcXRBekhvaXlHR0xLaUVMY3RUUjVSRXJVdzc2S3MrT2tNSytuYUtOby9UTklPKzZub2lCWDA3UFp2MTFBejZ0aGl4SGIrQlVIWEFOZ3VheG10Mm82VDJRVVhicGpjS0JIMWJqZkJMMHRwYmlDNWROTmRLZVZzd3lJT2FsRW12RTI4UlpMUWV2N1ZKSllocE5JYVQxMW9rU3lvYTROVVcwbFEyM3l0MVhOS0hLSTJrYXR1NnpSZEhTYXNlQWpXazRXaTFveHNsUWpidXRLQzFnMEt1NnY0V0NvVkZCSW5YYlc3RzRDYk9XMTV4cGN1MDFnbk1DUGQrMGR2dlpkdDB0NllhMU9XVkh6TWFFM2RGK1BxYzlRWGwwaktWcmJUVWxKWkJwSzIxTlI2Myt6cXVOZVZ0VGNsRTFvbmJqSnRXbG1Hc25Nd2wzMTgxdG1PNHVYa2ZYcCtsdUFWRVpWN0tDNmx6N3pINEhPTTM1ZnZSNCtFOSs0c3YvN1ZiY0pBTERsVCtsRzNXZjIzYXUxR0ZvRkVVR1JJNnNhT2kzZjhKLy93ZlVFc0RCQlFBQUFBSUFDVUlsbDNCRUp1UU9BTUFBRWdKQUFBeEFBQUFhM1ZpWldwekwzTjBZWEowZFhCZmMyTnlhWEIwY3k5MFlXTjZMM1JtWjE5MGNtRnVjM0J2Y25SZmRHRmplaTVxYzVWV3dZN2JOaEM5K3l2WVhMSUdFbHVTTFh1MVFRcHMyKzBHYUxJdGtNMmxRVURRMGxoaVJaRXNTWGx0Ri8zM2pweE5pcUVqSkRIZ3d6dzlEbWVvTjQrYXo1bDEwamdaRGxmc2Vab21reWU5QithRGsyVjQ4bUl5bWMvWmF5TXFKcnNPS2lrQ3FBTVQyd0NPM2Y5Nnk0SW9qL1BTYUIrRURuNzJsMmNYejlNa21jN1lid0NXeWVBWjVxNmxGb3FCeHFUZ1o1UDNFNGEvcDhKYUphSGl3blhHZ2J2cWhpcU92S3M1NE44NkUwdzRXSGo2N0d2MHBxdXpiSXltWmF1RTV3cDI0UGhPMXFEQmplWjhKRnZwZzFIY1F5ZDVyNlhSWTN4dm9aUkM4UTRVQUEvQ3Q3d1RXdFRnUHEwb0hlQ1pmVjVRSys1Z1o5UlFUQVU3Z2VjV3pCalp5YTNDeVB0ZUJlNk1VcU5wZldOQzNXdGViVGhXcm1HTVJzcDljS0RMNWhOMWVKTlhRcVFaQlNRWEQ1WkM3WEpOZ2I0bThhWllPQUtVeDNWT2dBcEVyZUFMRUsrTnFrQ1RKMXZOaHhNNytCamRDa1dnZXJGcUthQk0yZktVVnR1MHkzUlZSUkN2RnpIU3RkazVabk5CTzJtRkt5NEpvdkQ0Z3hPUzF0YWxTYnFNa1hVRXJFUjZoc1NMaWpUaVpNdUNBb3Nzb2NBeVRudTVqaGhGSHNYeHRsSkxsQmZGMnFnaEcyOXNDeHIvdlRseXJQOE1pM1ozdGw1SEFIMnR2aFNPTitjUVBYSGZlaHpJTXNneWtvbTNPT0dSekwxMWFkNXNDQlpFNzNxZko4a1gwR0pKdFJIa01GSWUyUlJHKytLWHRPTytzMHZhY0grVUpONUJpWjZBcE1tSDJkYTRHMUUyRjdKaUwzOWsvNXhZY3NzdWZrQnRiNFNhM1YvLy9DZS91YnYrNmZYTkwvejIzZDNibWRTbDZpdnd1R1E2WmFNMDIvc2g2L1RGNU4vcFI1ZS9iNENGQjhOTzVzQ0cwajBURHBqVWFQYURmMHVjekNDM0VodyswQlZyeEE2WU5nelBIbzI5cW9FNXRCY0xvd2EvVmIzYzg0MEltUEF3YXV2RDltUHVPUlJTalQxOWREVVExbENwWnRsRFJ4MXBrZENoWFN5aU9GOTNncnJhTXVrNkN1U2lwTTZJV29sWDVZbUFDTmgwRVNWZjdTTkY1T3Q5Umd2S0wvZExLdG4xS3RzdjZPaXZpMnlmMDlrcG9xSnh1UEFtS1ZzSTM2MnU2emR2ZnY4R2RaMW81K3A2SlN1VXo3T1RtbXFIYWpJV1I5TXpMSUZkdjdzOUNlcVBJcG14TzhPR2o0bEtERWFLSHhEUS9mL0Y4RGpyQnFjS0x4MjhRTGNDcjBZNnliSnVBaCtzNTd2N3U4ZncxYmQwK0pGSWUvd1BVRXNEQkJRQUFBQUlBRTBHbGwwWGpIa2pnd1FBQUI4T0FBQXNBQUFBYTNWaVpXcHpMM04wWVhKMGRYQmZjMk55YVhCMGN5OTBabWRmZEhKaGJuTndiM0owWDJaMVpXd3Vhbk9WbDF0VDJ6Z1V4OS81RkllK0pGbW9TVUloM1RMc1RJZHRPM1JuMmM3UzlxWFRZV1JaZHRUSWtxdExTcnJsdSs4NXNza1Y0dUNYeE03dlhIVWsvM04wQkpXVnhrby9ld1hQai90N3o0SVQ0THlWM0Q4NzI5czdPb0xMenpBOFNmcEpINVJobVlPSzhZbURMRmlwQ3loTkJ0eG9OQWpjUzZNVHVCZ3pYUWd3V3MzQWp3VVMzbGpJZzFEZ21aNGNra3VqdVlCS1dKaUtzZVJLUUNaeXFXWHQ0QU9UMnNPVVdjbTBkMUN5R2JneHN5SjZjNnhzWE1xZklnT1RmaFBjSjN2WG5sa2ZxamRUZ1NaSlpaeS9SSGRkUWZkdy9nZjh0d2Q0eFVUUnYzVVkraHplc3lsTHFLWUx4WnpyZGtxcEJiY3M5OTR5N1NwanZaTmxVQXlESlZRMG9WaHo4Z0cvMTA0NnZiTWx4NStiWXA3bStac3pHc3QzeWZ2cmY2NGFGNnQrTDR6T1pmRkV0MjdtdkNoZFVodGZ4N3RWdDg0YlBrR3ZkVy9vNnJEZ0RUWlhUb1ZMVWxrcHBrWG5GWnowKzRlUE1FWXFZVk56aTlTZ3Y0S2xRbG1UKzdoVUxtRVpyVVN3NUc3d2NpZnlocFVwMW9LVDhnU2J5aWk1ZzBGcWplZGpvUkU4M3NvRnBYSnJDbko0dWczazByTk1LT1JlRHJkeVJuOFB3bmtFaVdzSEZ4VzE4WllwRlVxcXFDV0RHbHc0YnVOZGFWeHJBMFNKMjluWVhibWJYT0pxOGJFVStjNG1pN1hkaXVmU1RZUzk4Yk1LUndqcG5lRzBEUzZZTXJZOUFUeXJxbGs3UlNlWTBhM2NSQWdzZjBmc0tXMXRMSGJzcWc1RklYemJmcW1wcGRIYUJsZk1zaUoyWVB0b082bW1zUU5iNTlUaEd3QlhjL3pBUUpmZW1UeVhYREpGeDNpQ2htcllQMzNnbEhpSWZER2k3ZDhDY2xQaVNUV09mV3lKTHZBNGJZN0xiUml0SkwxVUo4U2V0TERHWm1YQUR1amk5UGYyWkhNL0dPM2d0U2g1YWlVVlAyd2hTejRZRGVzWHhWWk1XRDQ4N3U4UXV2cXBqa2NxSGp2RGxuWWlXZzBHQ0k2MmM5OER5elpuYUoxeTNBUy9RNEp1TWh1ekg1UDJzQ2lrNG9EdU1KYlRvRGpUVE1iTi9nTFppTjZoQ0tOUEpUendLSzB5ZkdmM3orWVAzVVJXMWZMRFdwb2t1QkZmSzBWYTVaS0VRTGRIWS9LRzhYRlg0djFDRk5GVkN3SlVJZWlGZmswV2V1eHNEc2tjdXZ0ZGdxU21XZVBDNVBlYXB3ZS9mc0UrL3BiTXRWa1BjSUNEWFhKUVI5R2s0TTdoMnBOK2pMbFFxditLUXFLSVpCVHlDb2x1cjdkdTZBSjI2M2JOMUlYMHo0VjJ4RHN5M2pDVjFCNEtUSVNyemZ1SDlSTWxkT0hIOEx6eDM5eHZ1RWlabzdTamFQb2lzNjlyZmFHZkg2czRFdzQzTTZYd04vUGp4SnFnczI3MDl4c01rcE9OVUR4WUczVXJYSVV5RmJhNzB0ZUVwUFFGdzVGQnpkNWJUV051ZVg1K0gzVXpxV1Z3SDhFNjljVXcwTlVNMWNIQjJjcGp5czhva2Z4Z1ZuYzdYejYrZlFjZjc2WG5WL2lreFcyRmNoeExKYVVQRHRORnFROGRPS0FWT0lET0lkQmJoLzQzMExNbWlkNXFqUFYwNytiZkhtOER6TXRkNm1XOVdlNUx1T3MxR3duL2ZyeE9zWXJnUlNPQmM4YlJLWTZEOGNBd2ZpVVkxWUJLMnFNR2xyaVg0QzlNR3dSdW52aEhwdU9RUXBtTkdoZ3E0NFhtczJSSldBZkhDcHFWV25vblRuaVBKYU4rRUZxZytJcVpmeUxtYlF4YzV4ZU5raWxUZ1V6N3llaGtvZFdwNVZMblpyUGxWbENUcy9QWXp1WjBpSDF1RmpEKzBIeWZkeVlDYTBsRWNDa0g3QloxN0g5UVN3RUNGQUFVQUFBQUNBQThDcFpkY3pOREtma0JBQURKQ0FBQUx3QUFBQUFBQUFBQUFBQUF0b0VBQUFBQVkyOXVabWxuTDNKbGJHbGhZbXhsWDNKbGJXOTJaWEl2YVcxdFpYSnphWFpsWDNabGFHbGpiR1Z6TG1wemIyNVFTd0VDRkFBVUFBQUFDQUNJQkpaZGdPdUdDc1VBQUFDSEFnQUFOUUFBQUFBQUFBQUFBQUFBdG9GR0FnQUFhM1ZpWldwekwyRnpjMlYwY3k5MFptY3ZiR0Z1Wnk5bGJsOTFjeTkwWm1kZmRISmhibk53YjNKMFgyVjRkSEpoTG1wemIyNVFTd0VDRkFBVUFBQUFDQUNJQkpaZFZlSzMrK0VBQUFDUkFnQUFOUUFBQUFBQUFBQUFBQUFBdG9GZUF3QUFhM1ZpWldwekwyRnpjMlYwY3k5MFptY3ZiR0Z1Wnk5eWRWOXlkUzkwWm1kZmRISmhibk53YjNKMFgyVjRkSEpoTG1wemIyNVFTd0VDRkFBVUFBQUFDQUNJQkpaZG5ydzBvVmtBQUFDTEFBQUFOUUFBQUFBQUFBQUFBQUFBdG9HU0JBQUFhM1ZpWldwekwyRnpjMlYwY3k5MFptY3ZjM1JoWTJ0ZlozSnZkWEJ6TDNSeVlXNXpjRzl5ZEY5aWFYQnNZVzVsTG1wemIyNVFTd0VDRkFBVUFBQUFDQUNJQkpaZHNzZDgvVnNBQUFDRUFBQUFOZ0FBQUFBQUFBQUFBQUFBdG9FK0JRQUFhM1ZpWldwekwyRnpjMlYwY3k5MFptY3ZjM1JoWTJ0ZlozSnZkWEJ6TDNSeVlXNXpjRzl5ZEY5amIyNXhkV1Z6ZEM1cWMyOXVVRXNCQWhRQUZBQUFBQWdBaUFTV1hjTC9zb3BaQUFBQWZnQUFBRFFBQUFBQUFBQUFBQUFBQUxhQjdRVUFBR3QxWW1WcWN5OWhjM05sZEhNdmRHWm5MM04wWVdOclgyZHliM1Z3Y3k5MGNtRnVjM0J2Y25SZlkyOXpiVzl6TG1wemIyNVFTd0VDRkFBVUFBQUFDQUNJQkpaZG44WmhLRm9BQUFDQkFBQUFOUUFBQUFBQUFBQUFBQUFBdG9HWUJnQUFhM1ZpWldwekwyRnpjMlYwY3k5MFptY3ZjM1JoWTJ0ZlozSnZkWEJ6TDNSeVlXNXpjRzl5ZEY5bGJYQmxjbTl5TG1wemIyNVFTd0VDRkFBVUFBQUFDQUNJQkpaZGpaZUFubDRBQUFDVEFBQUFPd0FBQUFBQUFBQUFBQUFBdG9GRkJ3QUFhM1ZpWldwekwyRnpjMlYwY3k5MFptY3ZjM1JoWTJ0ZlozSnZkWEJ6TDNSeVlXNXpjRzl5ZEY5bWFYTnJaWEpmZEhsd1pWOWlMbXB6YjI1UVN3RUNGQUFVQUFBQUNBQ0lCSlpkU1NESkVWWUFBQUI0QUFBQU1nQUFBQUFBQUFBQUFBQUF0b0g4QndBQWEzVmlaV3B6TDJGemMyVjBjeTkwWm1jdmMzUmhZMnRmWjNKdmRYQnpMM1J5WVc1emNHOXlkRjltZERFM0xtcHpiMjVRU3dFQ0ZBQVVBQUFBQ0FDSUJKWmRBWjl0OWxrQUFBQitBQUFBTkFBQUFBQUFBQUFBQUFBQXRvR2lDQUFBYTNWaVpXcHpMMkZ6YzJWMGN5OTBabWN2YzNSaFkydGZaM0p2ZFhCekwzUnlZVzV6Y0c5eWRGOW5ZV3h2Y21VdWFuTnZibEJMQVFJVUFCUUFBQUFJQUlnRWxsMFVQWUE1VndBQUFIc0FBQUF6QUFBQUFBQUFBQUFBQUFDMmdVMEpBQUJyZFdKbGFuTXZZWE56WlhSekwzUm1aeTl6ZEdGamExOW5jbTkxY0hNdmRISmhibk53YjNKMFgyaGhjbkI1TG1wemIyNVFTd0VDRkFBVUFBQUFDQUNJQkpaZDBISEpQVjhBQUFDVEFBQUFPd0FBQUFBQUFBQUFBQUFBdG9IMUNRQUFhM1ZpWldwekwyRnpjMlYwY3k5MFptY3ZjM1JoWTJ0ZlozSnZkWEJ6TDNSeVlXNXpjRzl5ZEY5b1lYSndlVjlrY25sZmRtRnVMbXB6YjI1UVN3RUNGQUFVQUFBQUNBQ0lCSlpkaGxtK2Rsb0FBQUNCQUFBQU5RQUFBQUFBQUFBQUFBQUF0b0d0Q2dBQWEzVmlaV3B6TDJGemMyVjBjeTkwWm1jdmMzUmhZMnRmWjNKdmRYQnpMM1J5WVc1emNHOXlkRjlvYjNKcGVtOXVMbXB6YjI1UVN3RUNGQUFVQUFBQUNBQ0lCSlpkWGtuM3UxY0FBQUI3QUFBQU13QUFBQUFBQUFBQUFBQUF0b0ZhQ3dBQWEzVmlaV3B6TDJGemMyVjBjeTkwWm1jdmMzUmhZMnRmWjNKdmRYQnpMM1J5WVc1emNHOXlkRjl0WXpFM01pNXFjMjl1VUVzQkFoUUFGQUFBQUFnQWlBU1dYWDBHZXU1WkFBQUFmZ0FBQURRQUFBQUFBQUFBQUFBQUFMYUJBZ3dBQUd0MVltVnFjeTloYzNObGRITXZkR1puTDNOMFlXTnJYMmR5YjNWd2N5OTBjbUZ1YzNCdmNuUmZiblZuWjJWMExtcHpiMjVRU3dFQ0ZBQVVBQUFBQ0FBOENwWmRQVTJweEhnUEFBQjdvQUFBUHdBQUFBQUFBQUFBQUFBQXRvR3REQUFBYTNWaVpXcHpMM05sY25abGNsOXpZM0pwY0hSekwybHRiV1Z5YzJsMlpWOTJaV2hwWTJ4bGN5OTBabWRmZEhKaGJuTndiM0owWDJWNGRISmhMbXB6VUVzQkFoUUFGQUFBQUFnQUpRaVdYWlovOHBSeERnQUF5dEFBQURBQUFBQUFBQUFBQUFBQUFMYUJnaHdBQUd0MVltVnFjeTl6WlhKMlpYSmZjMk55YVhCMGN5OTBZV042TDNSbVoxOTBjbUZ1YzNCdmNuUmZkR0ZqZWk1cWMxQkxBUUlVQUJRQUFBQUlBQ1VJbGwzQkVKdVFPQU1BQUVnSkFBQXhBQUFBQUFBQUFBQUFBQUMyZ1VFckFBQnJkV0psYW5NdmMzUmhjblIxY0Y5elkzSnBjSFJ6TDNSaFkzb3ZkR1puWDNSeVlXNXpjRzl5ZEY5MFlXTjZMbXB6VUVzQkFoUUFGQUFBQUFnQVRRYVdYUmVNZVNPREJBQUFIdzRBQUN3QUFBQUFBQUFBQUFBQUFMYUJ5QzRBQUd0MVltVnFjeTl6ZEdGeWRIVndYM05qY21sd2RITXZkR1puWDNSeVlXNXpjRzl5ZEY5bWRXVnNMbXB6VUVzRkJnQUFBQUFUQUJNQVRnY0FBSlV6QUFBQUFBPT0ifQ==","signature":"nvMQ8quxrYpaQ5cWNqh5ukvnq8llRqPfLRHfcZFZlocbUwkyBBWB90CZIfcQXzrgL3Oljw43jKtZXSPjx3VZeiQ8AKnwgQjfwAQvq5mwDatrPIlUCL8rL9s68THGT4DLP9F252aCrhO1CehTx1+CRzlC1q7reKLGiYDvke7807KO8OOUQCD/7TZ1xBt7LMNp7lehEwBrvsmbKfdhiCM630EtM59uswJgSs/wt0AbBj6wwwlVx+OBIWpM2En8AdyZuP4H5Q4IKQ5SLiGlc/w0cljblsdiN0ib6trGH3uFG8uQi6zXbowElPzyXknsBWG/nHz6LkLvRQFAiJYpsOIBA6XuAfmPNPkncX4UzjlsCfv6qLqg0tlcAMOfNVNHkqmixZ+qjalazF3s0soDeUoooQaGUAQpa2sVUmvQOHku/FPbPVUjZuFvmiycNvO4ifhmN68FY7dwu+LOcWUNVCwWETB5RemJum+W2+GTjtQOTBMVW307e5zuAkIe/jj8vYbw"}'
$utf = New-Object Text.UTF8Encoding($false,$true)
$mode = $env:TFGU_MODE
if (!$mode) { $mode = 'install' }
$script:lock = $null
$sha = [Security.Cryptography.SHA256]::Create()
function Digest([byte[]]$bytes) {
    return [BitConverter]::ToString($sha.ComputeHash($bytes)).Replace('-','').ToLowerInvariant()
}
function FileHash([string]$path) {
    if ([IO.File]::Exists($path)) { return Digest ([IO.File]::ReadAllBytes($path)) }
    return '-'
}
function TextHash([string]$path) {
    return Digest ($utf.GetBytes([IO.File]::ReadAllText($path).Replace([Environment]::NewLine,[string][char]10)))
}
function Guard([string]$path) {
    if (Test-Path -LiteralPath $path) {
        if (([IO.File]::GetAttributes($path) -band [IO.FileAttributes]::ReparsePoint) -ne 0) { throw "Обнаружена ссылка или junction. Проверьте путь $path" }
    }
}
function LocalPath([string]$name) {
    if ($name -cnotmatch '\A(?:config/reliable_remover/immersive_vehicles\.json|kubejs/(?:startup|server)_scripts/(?:tacz/|immersive_vehicles/)?tfg_transport_[a-z0-9_]+\.js|kubejs/assets/tfg/(?:stack_groups/transport_[a-z0-9_]+|lang/(?:ru_ru|en_us)/tfg_transport_[a-z0-9_]+)\.json)\z') { throw "Недопустимый путь в обновлении $name" }
    $p = $game
    foreach ($segment in $name.Split('/')) {
        $p = [IO.Path]::Combine($p,$segment)
        Guard $p
    }
    if ([IO.Directory]::Exists($p)) { throw "Вместо файла найдена папка $p" }
    return $p
}
function SaveBytes([string]$path,[byte[]]$bytes) {
    Guard $path
    [void][IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($path))
    $tmp = $path+'.'+[guid]::NewGuid().ToString('N')+'.part'
    try {
        [IO.File]::WriteAllBytes($tmp,$bytes)
        if ([IO.File]::Exists($path)) { [IO.File]::Replace($tmp,$path,[System.Management.Automation.Language.NullString]::Value) }
        else { [IO.File]::Move($tmp,$path) }
    } finally { if ([IO.File]::Exists($tmp)) { [IO.File]::Delete($tmp) } }
}
function SaveJson([string]$path,$data) { SaveBytes $path ($utf.GetBytes((ConvertTo-Json -InputObject $data -Depth 8 -Compress))) }
function GetFeed([string]$address) {
    [uri]$uri = $address
    if (!$uri.IsAbsoluteUri -or $uri.Scheme -ne 'https' -or $uri.UserInfo) { throw 'Для загрузки нужен адрес HTTPS.' }
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $req = [Net.HttpWebRequest]::Create($uri)
    $req.UserAgent = 'TFG-Transport-Updater/1.0.1'
    $req.Timeout = 20000
    $req.ReadWriteTimeout = 20000
    $req.MaximumAutomaticRedirections = 6
    $req.CachePolicy = New-Object Net.Cache.RequestCachePolicy([Net.Cache.RequestCacheLevel]::NoCacheNoStore)
    $res = $req.GetResponse()
    try {
        if ($res.ResponseUri.Scheme -ne 'https' -or $res.ContentLength -gt 4MB) { throw 'Некорректный ответ сервера обновлений.' }
        $stream = $res.GetResponseStream()
        $output = New-Object IO.MemoryStream
        $chunk = New-Object byte[] 16384
        while (($read = $stream.Read($chunk,0,$chunk.Length)) -gt 0) {
            if ($output.Length+$read -gt 4MB) { throw 'Ответ превышает 4 МБ.' }
            $output.Write($chunk,0,$read)
        }
        return $utf.GetString($output.ToArray())
    } finally { $res.Close() }
}
function ValidatePack([string]$text) {
    if ($text.Length -gt 4MB) { throw 'Слишком большой пакет.' }
    $envelope = ConvertFrom-Json -InputObject $text
    $payload = [Convert]::FromBase64String($envelope.data)
    $sig = [Convert]::FromBase64String($envelope.signature)
    $rsa = New-Object Security.Cryptography.RSACryptoServiceProvider
    $rsa.PersistKeyInCsp = $false
    try {
        $rsa.ImportCspBlob([Convert]::FromBase64String($publicKey))
        if (!$rsa.VerifyData($payload,'SHA256',$sig)) { throw 'Подпись пакета не прошла проверку.' }
    } finally { $rsa.Dispose() }
    $pkg = ConvertFrom-Json -InputObject ($utf.GetString($payload))
    if ($pkg.format -cne 'TFG-Transport/1' -or $pkg.base -cne '0.13.21' -or $pkg.version -cnotmatch '^\d+\.\d+\.\d+$') { throw 'Несовместимый выпуск.' }
    $files = @{}
    $names = @{}
    $bytes = [Convert]::FromBase64String($pkg.archive)
    $mem = [IO.MemoryStream]::new($bytes,$false)
    $zip = [IO.Compression.ZipArchive]::new($mem,[IO.Compression.ZipArchiveMode]::Read)
    try {
        $size = 0
        foreach ($entry in $zip.Entries) {
            $name = $entry.FullName
            [void](LocalPath $name)
            $size += $entry.Length
            if ($entry.Length -gt 1MB -or $size -gt 8MB -or $files.Count -ge 256 -or $files.ContainsKey($name)) { throw 'Неверный размер или повтор пути в ZIP.' }
            $reader = $entry.Open()
            $buffer = New-Object IO.MemoryStream
            try {
                $block = New-Object byte[] 16384
                while (($n = $reader.Read($block,0,$block.Length)) -gt 0) {
                    if ($buffer.Length+$n -gt $entry.Length) { throw 'Некорректная запись ZIP.' }
                    $buffer.Write($block,0,$n)
                }
                if ($buffer.Length -ne $entry.Length) { throw 'Архив повреждён.' }
                $files[$name] = $buffer.ToArray()
                $names[$name] = Digest $files[$name]
            } finally { $reader.Dispose(); $buffer.Dispose() }
        }
    } finally { $zip.Dispose(); $mem.Dispose() }
    if (!$files.ContainsKey('config/reliable_remover/immersive_vehicles.json') -or !$files.ContainsKey('kubejs/startup_scripts/tfg_transport_fuel.js')) { throw 'Неполный пакет TFG.' }
    return @{ Version=[version]$pkg.version; Data=$files; Hashes=$names; Legacy=$pkg.legacy; Id=(Digest $bytes) }
}
function CheckReliableRemover {
    # TFG 0.13.21, CurseForge project 1420447, file 10171142.
    # Prism uses 3.10.1+1.20.1, CurseForge may use 3.10.1-1.20.1.
    $mods = [IO.DirectoryInfo]::new((Join-Path $game 'mods'))
    $expected = '4ced62f2daf64a69ba6778bf533f744d7c937d5f0e22b610da050f3a62f58bbc'
    foreach ($file in $mods.EnumerateFiles('*.jar')) {
        if ($file.Extension -ne '.jar' -or $file.Length -ne 838144) { continue }
        if (($file.Attributes -band [IO.FileAttributes]::ReparsePoint) -ne 0) { continue }
        if ((FileHash $file.FullName) -eq $expected) { return }
    }
    throw 'В mods не найден оригинальный Reliable Remover 3.10.1 для Forge 1.20.1. Проверьте, что мод включён в профиле TFG 0.13.21. Переименовывать JAR не нужно.'
}
function CheckBase {
    if ([IO.File]::Exists("$game\server.properties") -or [IO.File]::Exists("$game\server.jar")) { throw 'Это сервер. Обновлятор предназначен для клиентских сборок.' }
    $cfg = Join-Path ([IO.Path]::GetDirectoryName($game)) 'instance.cfg'
    if ([IO.File]::Exists($cfg)) {
        $ver = [regex]::Match([IO.File]::ReadAllText($cfg),'(?m)^ManagedPackVersionName=([^\r\n]+)')
        if ($ver.Success -and $ver.Groups[1].Value.Trim() -ne '0.13.21') { throw 'У профиля другая версия. Нужна TFG 0.13.21.' }
    }
    $baseFiles = @{
        'kubejs/server_scripts/immersive_vehicles/recipes.vehicles.js'='f99a4867cb0bd9d3d83648d02f4b2ef73ba74b06bd49c45b1a93c6fe84aa6a3a'
        'kubejs/startup_scripts/tacz/constants.js'='22a61bbc47db5654fb371fdb5634d2cafd11bb63d83983b2d691817360ee5acb'
        'kubejs/server_scripts/tacz/index_modifiers.js'='1a0a229f44ebdeabd80d2897affff93790ce739e7004299be91ae1c6b9f5c03d'
    }
    foreach ($key in $baseFiles.Keys) {
        $path = Join-Path $game $key
        if (![IO.File]::Exists($path) -or (TextHash $path) -ne $baseFiles[$key]) { throw "Не совпадает файл TFG 0.13.21 — $key" }
    }
    foreach ($jar in @('TerraFirmaGreg-Core-Modern-0.9.38.jar','Immersive-Vehicles-1.20.1-25.0.0.jar','MTS-Official-Pack-1.20.1-V30.jar','1.16.5-1.20.1-Belroft-Motors-Mk-15-5.jar','create-automotives-1.20.1-V2.jar','tacz-1.20.1-1.1.8-hotfix2.jar','taczjs-forge-1.4.2+mc1.20.1.jar','kubejs-forge-2001.6.5-build.24.jar')) {
        if (![IO.File]::Exists("$game\mods\$jar")) { throw "В базовой сборке не найден $jar" }
    }
    CheckReliableRemover
}
function CheckClosed {
    $log = "$game\logs\latest.log"
    if ([IO.File]::Exists($log)) {
        try { $test = [IO.File]::Open($log,'Open','Read','None'); $test.Dispose() }
        catch { throw 'Закройте Minecraft этого профиля и запустите обновлятор снова.' }
    }
    foreach ($proc in @(Get-CimInstance Win32_Process -Filter "Name='javaw.exe' OR Name='java.exe'" -ErrorAction SilentlyContinue)) {
        if ($proc.CommandLine -and $proc.CommandLine.Replace('/','\').IndexOf($game,[StringComparison]::OrdinalIgnoreCase) -ge 0) { throw 'Сначала закройте Minecraft этого профиля.' }
    }
}
function ReadState([string]$path) {
    if (![IO.File]::Exists($path)) { return $null }
    Guard $path
    $state = ConvertFrom-Json -InputObject ([IO.File]::ReadAllText($path))
    if ($state.backup -cnotmatch '^[0-9a-f]{32}$') { throw 'Повреждена запись установки.' }
    return @{ Pack=(ValidatePack $state.envelope); Backup=$state.backup }
}
function CanReplace($pack,$prior,[string]$name,[string]$hash) {
    if ($hash -eq '-' -or $hash -eq $pack.Hashes[$name]) { return $true }
    if ($prior -and $hash -eq $prior.Pack.Hashes[$name]) { return $true }
    $legacy = $pack.Legacy.PSObject.Properties[$name]
    if ($legacy -and $legacy.Value -contains $hash) { return $true }
    return ($name -eq 'config/reliable_remover/immersive_vehicles.json' -and $hash -eq 'a81820554f15b8562208ee9d1468f70d2576154c6177fd9d7eeedb43bc00201e')
}
function PrepareRestore([string]$dir,$current,$prior) {
    Guard $dir
    $restore = @{}
    $index = ConvertFrom-Json -InputObject ([IO.File]::ReadAllText("$dir\index.json"))
    foreach ($entry in $index.changes) {
        $key = $entry.name
        [void](LocalPath $key)
        if (!$current.Hashes.ContainsKey($key) -and !($prior -and $prior.Pack.Hashes.ContainsKey($key))) { throw "Неизвестный путь $key" }
        if ($entry.before -eq '-') { $restore[$key]=$null }
        else {
            $saved = Join-Path $dir $key
            if ((FileHash $saved) -ne $entry.before -or !(CanReplace $current $prior $key $entry.before)) { throw "Не совпадает резервная копия $key" }
            $restore[$key] = [IO.File]::ReadAllBytes($saved)
        }
    }
    return $restore
}
function ApplyChanges($changes,$expected,[string]$stateSource) {
    $done = @{}
    $miss = @()
    try {
        foreach ($k in $changes.Keys) {
            $file = LocalPath $k
            $was = FileHash $file
            if ($was -ne $expected[$k]) { throw "Файл изменился во время проверки — $k" }
            if ($was -eq '-') { $done[$k]=$null } else { $done[$k]=[IO.File]::ReadAllBytes($file) }
            if ($null -eq $changes[$k]) { [IO.File]::Delete($file) }
            else {
                SaveBytes $file $changes[$k]
                if ((FileHash $file) -ne (Digest $changes[$k])) { throw "Ошибка записи $file" }
            }
        }
        if ($stateSource) { SaveBytes $active ([IO.File]::ReadAllBytes($stateSource)) }
        else { [IO.File]::Delete($active) }
    } catch {
        $message=$_.Exception.Message
        foreach ($k in $done.Keys) {
            try {
                $file = LocalPath $k
                if ($null -eq $done[$k]) { [IO.File]::Delete($file) }
                elseif ((FileHash $file) -ne (Digest $done[$k])) { SaveBytes $file $done[$k] }
            } catch { $miss += $k }
        }
        if ($miss.Count) { throw "Ошибка восстановления. Копии в $homeDir\backups. Проверьте $($miss -join ', ')" }
        throw "Изменения отменены. $message"
    }
}
function UpdateGame {
    if ($mode -notin @('install','check','rollback','offline')) { throw 'Варианты запуска: TFG-Update.cmd, TFG-Update.cmd check, TFG-Update.cmd rollback, TFG-Update.cmd offline' }
    Write-Host 'TFG Transport + TaCZ   /   TerraFirmaGreg 0.13.21   /   CMD 1.0.1'
    Write-Host $game
    Guard $game
    Guard $homeDir
    Guard $backups
    Guard $active
    CheckBase
    if ($mode -ne 'check') {
        CheckClosed
        [void][IO.Directory]::CreateDirectory($homeDir)
        $lockPath = Join-Path $homeDir 'update.lock'
        Guard $lockPath
        try { $script:lock = [IO.File]::Open($lockPath,'OpenOrCreate','ReadWrite','None') }
        catch { throw 'Другой процесс уже обновляет сборку или папка недоступна.' }
    }
    $prior = ReadState $active
    if ($mode -eq 'rollback') {
        if (!$prior) { throw 'Нет установки, выполненной этим обновлятором.' }
        $dir = Join-Path $backups $prior.Backup
        Guard $dir
        $prevPath = Join-Path $dir 'prior.json'
        $prev = ReadState $prevPath
        if (!$prev) { $prevPath = '' }
        $changes = PrepareRestore $dir $prior.Pack $prev
        $expected = @{}
        foreach ($name in $changes.Keys) {
            $hash = FileHash (LocalPath $name)
            $need = $prior.Pack.Hashes[$name]
            if (!$need) { $need = '-' }
            if ($hash -ne $need) { throw "Файл изменён после установки — $name. Откат остановлен." }
            $expected[$name]=$hash
        }
        ApplyChanges $changes $expected $prevPath
        Write-Host "Откат выполнен. Восстановлено файлов: $($changes.Count)."
        return
    }
    $feed = $defaultUrl
    $urlPath = Join-Path $clientDir 'TFG-Update.source.txt'
    if ([IO.File]::Exists($urlPath)) { $feed = [IO.File]::ReadAllText($urlPath).Trim() }
    if ($feed -and $mode -ne 'offline') {
        Write-Host 'Загрузка последнего выпуска по HTTPS...'
        try { $envelope = GetFeed $feed }
        catch { throw "Не удалось получить обновление по HTTPS. $($_.Exception.Message) Для встроенной версии используйте TFG-Update.cmd offline." }
    } else {
        Write-Host 'Локальный выпуск внутри обновлятора.'
        $envelope = $embedded
    }
    $pkg = ValidatePack $envelope
    $floor = ValidatePack $embedded
    foreach ($known in @($floor, $(if ($prior) { $prior.Pack }))) {
        if (!$known) { continue }
        if ($pkg.Version -lt $known.Version) { throw 'Доступный выпуск старее установленного или встроенного. Понижение отменено.' }
        if ($pkg.Version -eq $known.Version -and $pkg.Id -ne $known.Id) { throw 'Два разных архива с одним номером версии. Обратитесь к автору.' }
    }
    Write-Host "Версия патча $($pkg.Version). Подпись проверена."
    $changes = @{}
    $expected = @{}
    $keys = @($pkg.Hashes.Keys)
    if ($prior) { $keys += @($prior.Pack.Hashes.Keys) }
    foreach ($name in ($keys | Sort-Object -Unique)) {
        $path = LocalPath $name
        $hash = FileHash $path
        if ($hash -eq $pkg.Hashes[$name] -or ($hash -eq '-' -and !$pkg.Hashes.ContainsKey($name))) { continue }
        if (!(CanReplace $pkg $prior $name $hash)) { throw "Есть собственные правки в $name. Файлы игры не изменены." }
        $changes[$name] = $pkg.Data[$name]
        $expected[$name] = $hash
        Write-Host "  $name"
    }
    if ($changes.Count -eq 0 -and (!$prior -or $prior.Pack.Version -eq $pkg.Version)) {
        Write-Host 'Все файлы актуальны.'
        return
    }
    Write-Host "Изменений: $($changes.Count)."
    if ($mode -eq 'check') { Write-Host 'Проверка завершена. Ничего не установлено.'; return }
    $backupId=[guid]::NewGuid().ToString('N')
    $dir=Join-Path $backups $backupId
    [void][IO.Directory]::CreateDirectory($dir)
    $items=@()
    foreach ($name in $changes.Keys) {
        $items += @{name=$name; before=$expected[$name]}
        if ($expected[$name] -ne '-') {
            $saved=Join-Path $dir $name
            SaveBytes $saved ([IO.File]::ReadAllBytes((LocalPath $name)))
            if ((FileHash $saved) -ne $expected[$name]) { throw "Ошибка резервного копирования $name" }
        }
    }
    if ($prior) { SaveBytes "$dir\prior.json" ([IO.File]::ReadAllBytes($active)) }
    SaveJson "$dir\index.json" @{changes=$items}
    SaveJson "$dir\new.json" @{backup=$backupId; envelope=$envelope}
    CheckClosed
    ApplyChanges $changes $expected "$dir\new.json"
    Write-Host "Готово. Установлен патч $($pkg.Version). Можно запускать Minecraft."
    Write-Host "Копия сохранена в $dir"
}
try {
    $game=$clientDir
    foreach ($child in @('.minecraft','minecraft')) {
        $candidate=Join-Path $clientDir $child
        if ([IO.Directory]::Exists("$candidate\kubejs")) { $game=$candidate; break }
    }
    $homeDir = Join-Path $game '.tfg-updates'
    $backups = Join-Path $homeDir 'backups'
    $active = Join-Path $homeDir 'active.json'
    UpdateGame
} catch {
    Write-Host "Ошибка. $($_.Exception.Message)" -ForegroundColor Red
    exit 1
} finally {
    if ($script:lock) { $script:lock.Dispose() }
    $sha.Dispose()
}
exit 0
