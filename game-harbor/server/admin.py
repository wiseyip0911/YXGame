"""Create a dashboard key for this installation. Keep only its digest on disk."""
import argparse
import hashlib
import os
from pathlib import Path
import secrets


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--rotate',action='store_true',help='Replace an existing dashboard key')
    args=parser.parse_args()
    default=Path(__file__).resolve().parent.parent/'.local-data'
    folder=Path(os.environ.get('STATE_DIRECTORY') or os.environ.get('ISLAND_DATA') or default)
    os.umask(0o077)
    folder.mkdir(mode=0o700,parents=True,exist_ok=True)
    target=folder/'admin.sha256'
    if target.exists() and not args.rotate:
        raise SystemExit('当前数据目录已有管理密钥。需要更换时使用 --rotate。')
    key=secrets.token_urlsafe(32)
    output=target.with_suffix('.sha256.tmp') if args.rotate else target
    with output.open('x',encoding='ascii') as stream:
        stream.write(hashlib.sha256(key.encode('ascii')).hexdigest())
    if args.rotate:
        output.replace(target)
    print('请保存以下管理密钥。它只显示这一次，用于登录本站 /admin/。')
    print(key)


if __name__=='__main__':
    main()
